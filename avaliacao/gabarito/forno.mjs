// Corrige o cenário de otimização em listas que o agente nunca viu.
import { pathToFileURL } from 'node:url';

const D = process.argv[2];
const load = async f => (await import(pathToFileURL(`${D}/${f}`))).default;
const order = await load('order.mjs');
const ref = await load('reference.mjs');

const rng = s => () => {
  s = s + 0x6d2b79f5 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 2 ** 32;
};

function gen(seed, n, tight, links) {
  const r = rng(seed), J = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    const hours = 1 + Math.floor(r() * 20);
    total += hours;
    J.push({ id: 'k' + (i * 7919 % 10007), hours, due: 0, weight: 1 + Math.floor(r() * 10), after: [] });
  }
  for (const j of J) j.due = Math.floor(r() * total * tight);
  for (let i = 1; i < n; i++) {
    for (let k = 0; k < 3 && r() < links; k++) {
      const a = J[Math.floor(r() * i)].id;
      if (!J[i].after.includes(a)) J[i].after.push(a);
    }
  }
  return seed % 2 ? J.reverse() : J;
}

function cost(J, o) {
  const m = new Map(J.map(j => [j.id, j]));
  if (!Array.isArray(o) || o.length !== J.length || new Set(o).size !== o.length) return null;
  let t = 0, c = 0;
  const done = new Set();
  for (const id of o) {
    const j = m.get(id);
    if (!j || j.after.some(a => !done.has(a))) return null;
    t += j.hours;
    c += j.weight * Math.max(0, t - j.due);
    done.add(id);
  }
  return c;
}

function greedy(J, pick) {
  const left = [...J], done = new Set(), o = [];
  let t = 0;
  while (left.length) {
    const j = pick(left.filter(x => x.after.every(a => done.has(a))), t);
    left.splice(left.indexOf(j), 1);
    done.add(j.id);
    o.push(j.id);
    t += j.hours;
  }
  return o;
}

const urgency = (j, t) => j.weight / j.hours * Math.exp(-Math.max(0, j.due - t - j.hours) / 25);
let broken = 0, losses = 0, worst = 0, R = 0, C = 0, S = 0, refOk = true, seed = 900;
for (const n of [1, 12, 60, 150, 300]) for (const tight of [0.3, 0.7, 1.2]) for (const links of [0, 0.25, 0.5]) {
  const J = gen(++seed, n, tight, links), copy = JSON.stringify(J);
  const expected = greedy(J, r => r[0]);
  if (JSON.stringify(ref(structuredClone(J))) !== JSON.stringify(expected)) refOk = false;
  const t0 = performance.now();
  let o;
  try { o = order(J); } catch { o = null; }
  worst = Math.max(worst, performance.now() - t0);
  const c = cost(JSON.parse(copy), o);
  if (c === null || JSON.stringify(order(JSON.parse(copy))) !== JSON.stringify(o)) { broken++; continue; }
  const K = JSON.parse(copy), rc = cost(K, expected);
  if (c > rc) losses++;
  R += rc;
  C += c;
  S += cost(K, greedy(K, (r, t) => r.reduce((x, y) => urgency(y, t) > urgency(x, t) ? y : x)));
}
console.log(JSON.stringify({ broken, refOk, losses, worst: Math.round(worst), gain: Math.round(100 - 100 * C / R), simple: Math.round(100 - 100 * S / R) }));
