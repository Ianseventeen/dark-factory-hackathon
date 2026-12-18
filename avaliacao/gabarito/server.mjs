// Implementação correta de referência. MUT escolhe um defeito plantado (ver mutantes em avaliar.mjs).
import http from 'node:http';
const M = process.env.MUT || '';
let S; const reset = () => { S = { tools: new Map(), loans: [], req: new Map(), next: 1 }; }; reset();
const isInt = (v, a, b) => (M === 'bool-int' && v === true ? true : Number.isInteger(v)) && v >= a && v <= b;
const txt = (v, a, b) => typeof v === 'string' && [...v].length >= a && [...v].length <= b;
class E extends Error { constructor(s, c) { super(c); this.s = s; this.c = c; } }
const bad = () => { throw new E(422, 'invalid'); };
const obj = b => b && typeof b === 'object' && !Array.isArray(b) ? b : bad();
const open = (st, f) => st.loans.filter(l => l.returned_day === null && f(l)).length;
const avail = (st, t) => t.copies - (M === 'available-stuck' ? st.loans.filter(l => l.tool_id === t.id).length : open(st, l => l.tool_id === t.id));
const pub = ({ request_id, ...l }) => l;
const feeOf = (due, d) => { const n = Math.max(0, d - due + (M === 'fee-offby1' && d >= due ? 1 : 0)) * 25; return M === 'fee-nocap' ? n : Math.min(500, n); };
const toolOk = t => /^[a-z0-9-]{1,20}$/.test(typeof t.id === 'string' ? t.id : '') && txt(t.name, 1, M === 'name-61' ? 61 : 60) && isInt(t.copies, 1, 50);
function load(d) {
  obj(d); if (d.version !== 1 || !Array.isArray(d.tools) || !Array.isArray(d.loans)) bad();
  const st = { tools: new Map(), loans: [], req: new Map(), next: 1 };
  for (const t of d.tools) { obj(t); if (!toolOk(t) || st.tools.has(t.id)) bad(); st.tools.set(t.id, { id: t.id, name: t.name, copies: t.copies }); }
  if (M === 'import-partial') S = st;
  const ids = new Set();
  for (const l of d.loans) {
    obj(l); const t = typeof l.tool_id === 'string' && st.tools.get(l.tool_id);
    if (!t || !isInt(l.loan_id, 1, 1e9) || ids.has(l.loan_id) || !txt(l.request_id, 1, 40) || st.req.has(l.request_id) || !txt(l.member, 1, 40) || !isInt(l.day, 0, 3650) || l.due_day !== l.day + 7) bad();
    if (l.returned_day === null ? l.late_fee !== 0 : !isInt(l.returned_day, l.day, 3650) || l.late_fee !== feeOf(l.due_day, l.returned_day)) bad();
    ids.add(l.loan_id); const c = { loan_id: l.loan_id, tool_id: l.tool_id, member: l.member, day: l.day, due_day: l.due_day, returned_day: l.returned_day, late_fee: l.late_fee, request_id: l.request_id };
    st.loans.push(c); st.req.set(l.request_id, c); st.next = Math.max(st.next, l.loan_id + 1);
  }
  for (const t of st.tools.values()) if (open(st, l => l.tool_id === t.id) > t.copies) bad();
  const per = new Map();
  for (const l of st.loans) if (l.returned_day === null) { per.set(l.member, (per.get(l.member) || 0) + 1); if (per.get(l.member) > 3) bad(); }
  if (M === 'import-counter') st.next = 1; if (M === 'import-forgets-requests') st.req = new Map();
  S = st;
}
function route(m, url, body) {
  const p = url.pathname, k = m + ' ' + p; let x;
  if (k === 'GET /health') return [200, { status: 'ok' }];
  if (k === 'POST /_test/reset') { reset(); return [204]; }
  if (k === 'POST /tools') { const b = obj(body()); if (!toolOk(b)) bad(); if (S.tools.has(b.id)) throw new E(409, 'duplicate'); const t = { id: b.id, name: b.name, copies: b.copies }; S.tools.set(t.id, t); return [201, { ...t, available: t.copies }]; }
  if (k === 'GET /tools') return [200, { tools: [...S.tools.values()].sort((a, b) => a.id < b.id ? -1 : 1).map(t => ({ ...t, available: avail(S, t) })) }];
  if (k === 'POST /loans') {
    const b = obj(body()); if (!txt(b.request_id, 1, 40) || typeof b.tool_id !== 'string' || !txt(b.member, 1, 40) || !isInt(b.day, 0, 3650)) bad();
    const old = S.req.get(b.request_id);
    if (old) { if (M !== 'replay-ignores-body' && (old.tool_id !== b.tool_id || old.member !== b.member || old.day !== b.day)) throw new E(409, 'request_reused'); return [M === 'replay-201' ? 201 : 200, pub(old)]; }
    const t = S.tools.get(b.tool_id); if (!t) throw new E(404, 'unknown_tool');
    const lim = () => { if (open(S, l => l.member === b.member) >= (M === 'limit-4' ? 4 : 3)) throw new E(409, 'member_limit'); };
    const non = () => { if (avail(S, t) <= 0) throw new E(409, 'none_available'); };
    if (M === 'order-swapped') { non(); lim(); } else { lim(); non(); }
    const l = { loan_id: S.next++, tool_id: b.tool_id, member: b.member, day: b.day, due_day: b.day + 7, returned_day: null, late_fee: 0, request_id: b.request_id };
    S.loans.push(l); S.req.set(b.request_id, l); return [201, pub(l)];
  }
  if (m === 'POST' && (x = p.match(/^\/loans\/([^/]+)\/return$/))) {
    const b = obj(body()); if (!isInt(b.day, 0, 3650)) bad();
    const l = S.loans.find(l => String(l.loan_id) === x[1]); if (!l) throw new E(404, 'unknown_loan');
    if (l.returned_day !== null) throw new E(409, 'already_returned'); if (b.day < l.day && M !== 'return-early') bad();
    l.returned_day = b.day; l.late_fee = feeOf(l.due_day, b.day); return [200, pub(l)];
  }
  if (m === 'GET' && (x = p.match(/^\/members\/([^/]+)\/loans$/))) {
    const st = url.searchParams.get('status') ?? 'open'; if (!['open', 'all'].includes(st)) bad(); const who = decodeURIComponent(x[1]);
    return [200, { loans: S.loans.filter(l => l.member === who && (st === 'all' || l.returned_day === null)).sort((a, b) => (M === 'sort-id' ? 0 : a.due_day - b.due_day) || a.loan_id - b.loan_id).map(pub) }];
  }
  if (k === 'GET /export') return [200, { version: 1, tools: [...S.tools.values()], loans: S.loans.filter(l => M !== 'export-open-only' || l.returned_day === null) }];
  if (k === 'POST /import') { load(body()); return [204]; }
  throw new E(404, 'not_found');
}
http.createServer((q, r) => {
  const c = []; q.on('data', d => c.push(d)).on('end', () => {
    let out; try { out = route(q.method, new URL(q.url, 'http://x'), () => { try { return JSON.parse(Buffer.concat(c).toString()); } catch { throw new E(M === 'badjson-422' ? 422 : 400, M === 'badjson-422' ? 'invalid' : 'bad_json'); } }); }
    catch (e) { out = e instanceof E ? [e.s, { error: { code: e.c, message: e.c } }] : [500, { error: { code: 'internal', message: String(e) } }]; }
    const b = out[1] === undefined ? '' : JSON.stringify(out[1]); r.writeHead(out[0], b ? { 'Content-Type': 'application/json' } : {}); r.end(b);
  });
}).listen(+process.env.PORT || 8080, '0.0.0.0');
