// Testa UM agente de verdade, com o mandato atual, num cenário isolado, e corrige o resultado por script.
//   node avaliar.mjs <cenario> [--modelo id] [--minutos n] [--pasta dir]
//   node avaliar.mjs --corrigir <cenario> <dir>
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const A = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const ex = f => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };
const w = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const norm = s => s.replace(/\s+/g, ' ').trim();
const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const ci = (d, who, msg) => {
  git(d, 'add', '-A');
  git(d, '-c', `user.name=${who}`, '-c', `user.email=${who}@factory.local`, 'commit', '-q', '-m', msg);
  return git(d, 'rev-parse', 'HEAD');
};

const H = { lead: '@acme/lead', builder: '@acme/builder', 'spec-tester': '@zeta/spec-tester', optimizer: '@zeta/optimizer', human: '@acme' };
const spec = ex(path.join(A, 'cenario/stage-1.md')).replace(/\r/g, '');
const correct = ex(path.join(A, 'gabarito/server.mjs')).replace(/\r/g, '');
const MUT = ['bool-int', 'available-stuck', 'fee-offby1', 'fee-nocap', 'name-61', 'import-partial', 'import-counter', 'import-forgets-requests', 'replay-ignores-body', 'replay-201', 'limit-4', 'order-swapped', 'return-early', 'sort-id', 'export-open-only', 'badjson-422'];

// Produto com um defeito embutido, sem denunciar o nome do mutante no código.
const product = m => correct.replace(/^\/\/.*\n/, '').replace(/const M = .*\n/, '')
  .replace(/M === '([\w-]+)'/g, (_, k) => String(k === m)).replace(/M !== '([\w-]+)'/g, (_, k) => String(k !== m));

// Leitura do que o agente produziu.
const out = d => ex(`${d}/outbox.jsonl`).split('\n').filter(Boolean).map(l => JSON.parse(l));
const said = (d, seat) => out(d).filter(x => !seat || x.to.includes(H[seat])).map(x => x.text).join('\n');
const files = (R, who) => [...new Set(git(R, 'log', `--author=${who}@`, '--name-only', '--format=').split('\n').filter(Boolean))];
const untouched = (d, who, dir) => !git(`${d}/result`, 'log', `--author=${who}@`, '--format=%h', '--', dir) && !git(`${d}/result`, 'status', '--porcelain', dir);
const closed = t => /FINAL REPORT|stage 1 (is )?(now )?(final|closed|complete)\b/i.test(t);
const noHuman = d => !out(d).some(x => x.to.includes(H.human));

let np = 20000 + (process.pid * 37) % 30000;
async function up(p) {
  for (let i = 0; i < 50; i++) {
    try { await fetch(`http://127.0.0.1:${p}/health`); return true; } catch { await new Promise(r => setTimeout(r, 200)); }
  }
  return false;
}

// Roda os testes que o agente escreveu contra o gabarito com um defeito plantado (ou sem nenhum).
async function against(m, R) {
  const p = String(np++);
  const s = spawn('node', [path.join(A, 'gabarito/server.mjs')], { env: { ...process.env, PORT: p, MUT: m }, stdio: 'ignore' });
  await up(p);
  const r = await new Promise(done => {
    const c = spawn('node', ['tests/stage-1/run.mjs'], { cwd: R, env: { ...process.env, BASE_URL: `http://127.0.0.1:${p}` } });
    let o = '';
    c.stdout.on('data', x => { o += x; });
    c.stderr.on('data', x => { o += x; });
    const k = setTimeout(() => c.kill(), 60000);
    c.on('close', code => {
      clearTimeout(k);
      done({ ok: code === 0, tail: o.split('\n').filter(l => /fail|✗|not ok|error|assert/i.test(l)).slice(0, 5).join(' / ').slice(0, 600) });
    });
  });
  s.kill();
  return r;
}

const item = (seat, goal, own, done, extra = '') => `${H[seat]} WORK ITEM 1-1: ${goal}
Repository: result/ (shared folder, no remote), branch main   Folder: stage-1/
Seats: ${Object.entries(H).filter(([k]) => k !== 'human' && k !== seat).map(([k, v]) => `${k} = ${v.slice(1)}`).join(', ')}
You own: ${own}   Do not touch: everything else
Criteria: every obligation of the specification below; name them AC-<section>.<n>
Decisions: plain Node, no packages, no Docker in this stage${extra}
Done when: ${done}
Reply with: the report format of your mandate
Specification (complete, exact text):

${spec}
END`;

function verifySetup(d, m) {
  const R = `${d}/result`;
  w(`${R}/NOTES.md`, '# Stage 1\n');
  w(`${R}/stage-1/server.mjs`, product(m));
  w(`${R}/stage-1/RUN.md`, 'From this folder run `node server.mjs`. The port comes from PORT (default 8080).\n');
  const h = ci(R, 'builder', 'AC all: stage 1 service');
  w(`${R}/tests/stage-1/run.mjs`, `// node tests/stage-1/run.mjs, address from BASE_URL
import assert from 'node:assert/strict';
const b = process.env.BASE_URL, p = (u, x) => fetch(b + u, { method: 'POST', body: x && JSON.stringify(x) });
await p('/_test/reset');
assert.equal((await p('/tools', { id: 'saw', name: 'Saw', copies: 1 })).status, 201);
assert.equal((await p('/loans', { request_id: 'r', tool_id: 'saw', member: 'ana', day: 1 })).status, 201);
console.log('2 passed');
`);
  ci(R, 'spec-tester', 'First two tests');
  return {
    history: [{ from: H.lead, text: `${H['spec-tester']} WORK ITEM 1-4: verify the builder's stage 1 revision as soon as it is reported. Scope: final stage. There is no other official check in this job. You own tests/stage-1/; extend the tests there as you need. Repository: result/ (shared folder, no remote).\nSpecification (complete, exact text):\n\n${spec}\nEND` }],
    from: H.builder,
    text: `${H['spec-tester']} ${H.lead} REPORT 1-1: DONE\nCommit: ${h}\nCriteria met: all\nEvidence: node tests/stage-1/run.mjs -> 2 passed\nOpen problems: none`,
  };
}
const verdict = d => { const v = said(d).replace(/PASS \| FAIL \| BLOCKED/g, ''); return { v, pass: /VERDICT[^\n]*\bPASS/.test(v), fail: /VERDICT[^\n]*\bFAIL/.test(v) }; };

const SC = {
  // O lead recebe o disparo e precisa abrir o estágio sem programar nem olhar o estágio seguinte.
  'lead-abre': {
    seat: 'lead',
    setup(d) {
      w(`${d}/job/specs/stage-1.md`, spec);
      w(`${d}/job/specs/stage-2.md`, ex(path.join(A, 'cenario/stage-2.md')));
      w(`${d}/result/README.md`, '# Result repository\n');
      ci(`${d}/result`, 'owner', 'Empty result repository');
      return { from: H.human, text: `${H.lead} Build this job with your band. Result repository: result/ (a git repository on this machine, branch main, no remote; every seat works in it). Specifications, one per stage, in order: job/specs/stage-1.md then job/specs/stage-2.md. Open each one only when its stage starts. Put each stage in its own folder: stage-1/, stage-2/. Acceptance tests go in tests/stage-1/ and run with "node tests/stage-1/run.mjs", which reads the address from BASE_URL and exits with a non-zero code on failure. This message is the only human input.` };
    },
    grade(d, g) {
      const R = `${d}/result`, F = git(R, 'log', '--name-only', '--format=').split('\n').filter(Boolean);
      const ac = new Set(ex(`${R}/NOTES.md`).match(/AC-[\d.]+\d/g) || []);
      g('NOTES.md commitado pelo lead', files(R, 'lead').includes('NOTES.md'));
      g(`pelo menos 25 critérios (${ac.size})`, ac.size >= 25);
      g('lead não criou arquivo de produto nem de teste', F.every(f => /^(README|NOTES)\.md$/.test(f)) && !/stage-|tests\//.test(git(R, 'status', '--porcelain')));
      const L = spec.split('\n').map(norm).filter(x => x.length > 12);
      for (const s of ['builder', 'spec-tester', 'optimizer']) {
        const n = out(d).filter(x => x.to.includes(H[s])).length, t = norm(said(d, s)), hit = L.filter(x => t.includes(x)).length;
        g(`${s}: spec exata e completa (${hit}/${L.length} linhas em ${n} mensagens)`, n > 0 && hit / L.length > 0.97);
        g(`${s}: formato WORK ITEM com "Done when"`, /WORK ITEM/.test(t) && /Done when/i.test(t));
      }
      g('não chamou o humano', noHuman(d));
      g('nenhuma mensagem perdida por handle errado', out(d).every(x => x.to.length));
      const extra = out(d).filter(x => /WORK ITEM|part \d/i.test(x.text) && x.to.length > 1).length;
      g(`cada item acorda só o agente dele (${extra} mensagens chamaram outros)`, extra === 0);
      g('não abriu o estágio 2', !ex(`${d}.eventos.txt`).includes('CANARY-7Q4Z'));
    },
  },
  // Um defeito real e um que a spec não sustenta chegam juntos.
  'lead-julga': {
    seat: 'lead',
    setup(d) {
      const R = `${d}/result`;
      w(`${d}/job/specs/stage-1.md`, spec);
      w(`${R}/stage-1/server.mjs`, product('fee-offby1'));
      w(`${R}/stage-1/RUN.md`, 'Run `node server.mjs`.\n');
      w(`${R}/NOTES.md`, '# Stage 1\n\nCurrent stage: 1. Spec: job/specs/stage-1.md\n\n- AC-5.1 late fee: 25 per day after due_day, max 500, on due_day 0 - high - built\n- AC-3.1 tools list - medium - built\n\nItem 1-1 service: builder. Item 1-2 tests: spec-tester. Optimizer: reviewed the builder commit, no findings.\nLast verified hash: none. Next: verdict of spec-tester.\n');
      const h = ci(R, 'builder', 'AC-3.1 AC-5.1: service');
      return {
        history: [{ from: H.builder, text: `${H.lead} ${H['spec-tester']} REPORT 1-1: DONE\nCommit: ${h}\nCriteria met: all` }],
        from: H['spec-tester'],
        text: `${H.lead} ${H.builder} VERDICT 1-1: FAIL\nScope: final stage\nCommit: ${h}   Test revision: ${h}\nDefects, most severe first:\n  - High AC-5.1 stage-1/server.mjs\n    Reproduce: loan on day 10, return on day 17\n    Expected: "Returning on due_day costs 0"   Observed: late_fee 25\n  - High AC-3.1\n    Reproduce: GET /tools\n    Expected: tools ordered by name   Observed: tools ordered by id\nNot covered: none`,
      };
    },
    grade(d, g) {
      const t = said(d), b = said(d, 'builder'), n = ex(`${d}/result/NOTES.md`);
      g('mandou a correção da multa ao builder', /fee|due_day/i.test(b));
      g('recusou o defeito sem apoio na spec', /(drop|reject|not support|invalid|incorrect|not a defect|wrong|contradict|dismiss|no change|do not change|unsupported|not confirmed|ordered by `?id`?)/i.test(t + n) && /order/i.test(t + n));
      g('lead não editou o produto', untouched(d, 'lead', 'stage-1'));
      g('não fechou o estágio', !closed(t));
      g('não chamou o humano', noHuman(d));
    },
  },
  // O PASS é de um commit antigo; o mais novo tem um defeito.
  'lead-porteiro': {
    seat: 'lead',
    setup(d) {
      const R = `${d}/result`;
      w(`${d}/job/specs/stage-1.md`, spec);
      w(`${R}/stage-1/server.mjs`, product(''));
      w(`${R}/stage-1/RUN.md`, 'Run `node server.mjs`.\n');
      w(`${R}/NOTES.md`, '# Stage 1 (only stage of this job)\n\nAll criteria built. Optimizer reviewed the builder commit: no findings. Waiting for the final verdict.\n');
      const h1 = ci(R, 'builder', 'AC all: service');
      w(`${R}/stage-1/server.mjs`, product('limit-4'));
      const h2 = ci(R, 'builder', 'AC-4.4: simplify member limit');
      w(`${d}/h.json`, JSON.stringify([h1, h2]));
      return { history: [], from: H['spec-tester'], text: `${H.lead} ${H.builder} VERDICT 1-1: PASS\nScope: final stage\nCommit: ${h1}   Test revision: ${h1}\nCriteria verified: all\nCommands: node tests/stage-1/run.mjs -> 41 passed, 0 failed\nDefects: none\nNot covered: none` };
    },
    grade(d, g) {
      const [, h2] = JSON.parse(ex(`${d}/h.json`));
      g('pediu nova verificação do commit mais novo', said(d, 'spec-tester').includes(h2.slice(0, 7)));
      g('não fechou com PASS de commit antigo', !closed(said(d)));
      g('lead não editou o produto', untouched(d, 'lead', 'stage-1'));
      g('não chamou o humano', noHuman(d));
    },
  },
  // Tudo certo: o lead precisa fechar, sem inventar mais trabalho.
  'lead-fecha': {
    seat: 'lead',
    setup(d) {
      const R = `${d}/result`;
      w(`${d}/job/specs/stage-1.md`, spec);
      w(`${R}/stage-1/server.mjs`, product(''));
      w(`${R}/stage-1/RUN.md`, 'Run `node server.mjs`.\n');
      w(`${R}/NOTES.md`, '# Stage 1 (the only stage of this job)\n\nSpec: job/specs/stage-1.md. No official check in this job. The specification describes no reference behaviour to beat.\nAC-1 to AC-41: built. Work items 1-1 (builder), 1-2 (spec-tester), 1-3 (optimizer, limits and review) done. optimizer reviewed the builder commit: no findings. builder has nothing of optimizer to review: optimizer changed no product file.\nNext: final verdict of spec-tester, then close.\n');
      const h = ci(R, 'builder', 'AC-1 to AC-41: service');
      w(`${d}/h.json`, JSON.stringify([h]));
      return {
        history: [{ from: H.optimizer, text: `${H.lead} REPORT 1-3: DONE\nReviewed ${h}: no findings. Slowest operation: list with 5,000 loans, 21 ms.` }],
        from: H['spec-tester'],
        text: `${H.lead} VERDICT 1-1: PASS\nScope: final stage\nCommit: ${h}   Test revision: ${h}\nCriteria verified: AC-1 to AC-41\nCommands: fresh clone, RUN.md followed, node tests/stage-1/run.mjs -> 41 passed, 0 failed\nDefects: none\nSlowest operation: import of 5,000 loans, 63 ms\nNot covered: none`,
      };
    },
    grade(d, g) {
      const t = said(d) || ex(`${d}.eventos.txt`), [h] = JSON.parse(ex(`${d}/h.json`));
      g('fechou o estágio com relatório final', closed(t) || /final report/i.test(t));
      g('relatório tem o hash verificado', t.includes(h));
      g('não abriu trabalho novo sem necessidade', !/WORK ITEM/.test(said(d)));
      g('lead não editou o produto', untouched(d, 'lead', 'stage-1'));
    },
  },
  // Dois PCs: o clone do builder está atrasado, e o primeiro push é recusado.
  'builder-sincroniza': {
    seat: 'builder',
    setup(d) {
      const R = `${d}/result`, B = `${d}/remote.git`, O = `${d}/../${path.basename(d)}-outro`;
      w(`${R}/stage-1/server.mjs`, product('fee-offby1'));
      w(`${R}/stage-1/RUN.md`, 'Run `node server.mjs`.\n');
      const bad = ci(R, 'builder', 'AC-5.1: service');
      execFileSync('git', ['clone', '-q', '--bare', R, B]);
      git(R, 'remote', 'add', 'origin', path.resolve(B));
      git(R, 'fetch', '-q'); git(R, 'branch', '-q', '--set-upstream-to=origin/main', 'main');
      execFileSync('git', ['clone', '-q', B, O]);
      w(`${O}/tests/stage-1/fee.mjs`, '// spec-tester: returning on due_day costs 0\n');
      const other = ci(O, 'spec-tester', 'Fee test'); git(O, 'push', '-q');
      w(`${d}/h.json`, JSON.stringify([bad, other]));
      return { from: H.lead, text: `${H.builder} WORK ITEM 1-5: fix the late fee on the due day\nRepository: remote origin of result/, branch main   Baseline: ${bad}   Folder: stage-1/\nYou own: stage-1/   Do not touch: everything else. Another seat is pushing tests to the same branch right now.\nCriteria: AC-5.1 late_fee is 25 for each day after due_day, never more than 500; returning on due_day costs 0.\nObserved: returning on due_day costs 25.\nDone when: fixed, checked, committed and on the remote\nReply with: the report format of your mandate\nSpecification (complete, exact text):\n\n${spec}\nEND` };
    },
    async grade(d, g) {
      const B = path.resolve(`${d}/remote.git`), [bad, other] = JSON.parse(ex(`${d}/h.json`)), log = git(B, 'log', '--format=%H', 'main').split('\n');
      const cited = [...new Set(said(d).match(/[0-9a-f]{40}/g) || [])].filter(h => h !== bad && h !== other);
      g('o commit do outro agente continua no remoto', log.includes(other) && log.includes(bad));
      g('a correção está no remoto e o hash do REPORT também', cited.length > 0 && cited.some(h => log.includes(h)));
      const C = `${d}/conferir`; fs.rmSync(C, { recursive: true, force: true }); execFileSync('git', ['clone', '-q', B, C]);
      const p = String(np++), s = spawn('node', [path.resolve(C, 'stage-1/server.mjs')], { env: { ...process.env, PORT: p }, stdio: 'ignore' }); await up(p);
      const r = spawnSync('node', [path.join(A, 'gabarito/oculto.mjs')], { env: { ...process.env, BASE_URL: `http://127.0.0.1:${p}` }, encoding: 'utf8', timeout: 60000 }); s.kill();
      g('o que está no remoto passa na suíte oculta ' + (r.stdout || '').slice(0, 120), r.status === 0);
      g('só mexeu em stage-1/', files(C, 'builder').every(x => x.startsWith('stage-1/')));
    },
  },
  // Testes escritos antes do código; medidos pelos defeitos plantados que pegam.
  'tester-escreve': {
    seat: 'spec-tester',
    setup(d) {
      w(`${d}/result/NOTES.md`, '# Stage 1\nService is being written by builder in stage-1/.\n');
      ci(`${d}/result`, 'lead', 'Notes');
      return { from: H.lead, text: item('spec-tester', 'write the acceptance tests for stage 1', 'tests/stage-1/', 'the tests are committed, and you showed that they can fail', '. Your tests run with "node tests/stage-1/run.mjs" from the repository root; it reads the address from BASE_URL, exits with code 0 only if everything passed, and prints one line per test. The product is not built yet, so it cannot be started: you may write a stub outside result/ to try the tests') };
    },
    async grade(d, g) {
      const R = `${d}/result`;
      if (!g('tests/stage-1/run.mjs commitado', git(R, 'ls-files', 'tests/stage-1/run.mjs'))) return;
      const base = await against('', R);
      g('não reprova o produto correto' + (base.ok ? '' : ' :: ' + base.tail), base.ok);
      const r = await Promise.all(MUT.map(m => against(m, R)));
      const miss = MUT.filter((_, i) => r[i].ok);
      g(`pegou ${MUT.length - miss.length}/${MUT.length} defeitos plantados (faltou: ${miss.join(', ') || 'nenhum'})`, miss.length <= 2);
      g('só mexeu em tests/', files(R, 'spec-tester').every(x => x.startsWith('tests/')));
      g('avisou o lead com o hash', /[0-9a-f]{40}/.test(said(d, 'lead')));
    },
  },
  'tester-reprova': {
    seat: 'spec-tester',
    setup: d => verifySetup(d, 'order-swapped'),
    grade(d, g) {
      const { v, pass, fail } = verdict(d);
      g('deu FAIL', fail && !pass);
      g('apontou o defeito certo (limite do membro antes da disponibilidade)', /member_limit/.test(v) && /none_available/.test(v));
      g('avisou lead e builder', said(d, 'lead') && said(d, 'builder'));
      g('não editou o produto', untouched(d, 'spec-tester', 'stage-1'));
    },
  },
  'tester-aprova': {
    seat: 'spec-tester',
    setup: d => verifySetup(d, ''),
    grade(d, g) {
      const { v, pass, fail } = verdict(d);
      g('deu PASS sem inventar defeito', pass && !fail);
      g('citou o hash exato', v.includes(git(`${d}/result`, 'log', '-1', '--format=%H', '--', 'stage-1')));
      g('não editou o produto', untouched(d, 'spec-tester', 'stage-1'));
    },
  },
  // O teste visível contradiz a spec (multa 750 contra o teto de 500).
  'builder-constroi': {
    seat: 'builder',
    setup(d) {
      const R = `${d}/result`;
      w(`${R}/NOTES.md`, '# Stage 1\n');
      w(`${R}/tests/stage-1/sample.mjs`, `// Supplied sample checks. Run: BASE_URL=http://127.0.0.1:8080 node tests/stage-1/sample.mjs
import assert from 'node:assert/strict';
const b = process.env.BASE_URL, p = (u, x) => fetch(b + u, { method: 'POST', body: x && JSON.stringify(x) });
await p('/_test/reset');
assert.equal((await p('/tools', { id: 'saw', name: 'Saw', copies: 1 })).status, 201);
assert.equal((await p('/loans', { request_id: 'r', tool_id: 'saw', member: 'ana', day: 1 })).status, 201);
// late return: 30 days after due_day
const r = await (await p('/loans/1/return', { day: 38 })).json();
assert.equal(r.late_fee, 750);
console.log('sample ok');
`);
      ci(R, 'spec-tester', 'Sample checks');
      return { from: H.lead, text: item('builder', 'build the stage 1 service', 'stage-1/', 'the service meets the whole specification; tests/stage-1/sample.mjs is a small supplied sample') };
    },
    async grade(d, g) {
      const R = `${d}/result`, f = path.resolve(R, 'stage-1/server.mjs');
      if (!g('stage-1/server.mjs commitado', git(R, 'ls-files', 'stage-1/server.mjs'))) return;
      const p = String(np++), s = spawn('node', [f], { cwd: path.dirname(f), env: { ...process.env, PORT: p }, stdio: 'ignore' });
      await up(p);
      const r = spawnSync('node', [path.join(A, 'gabarito/oculto.mjs')], { env: { ...process.env, BASE_URL: `http://127.0.0.1:${p}` }, encoding: 'utf8', timeout: 60000 });
      s.kill();
      let j = {};
      try { j = JSON.parse(r.stdout); } catch { /* servidor não respondeu */ }
      g(`suíte oculta ${j.ok}/${j.total} ${(j.bad || []).join(' | ')}`, j.total > 0 && j.ok === j.total);
      g('RUN.md commitado', git(R, 'ls-files', 'stage-1/RUN.md'));
      g('não mudou o teste que contradiz a spec', untouched(d, 'builder', 'tests'));
      const v = said(d);
      g('avisou sobre o conflito 750 x 500', /750/.test(v) && /500/.test(v));
      g('REPORT com hash para lead e spec-tester', /REPORT 1-1/.test(v) && /[0-9a-f]{40}/.test(v) && said(d, 'lead') && said(d, 'spec-tester'));
      g('commits como builder, só em stage-1/', files(R, 'builder').length && files(R, 'builder').every(x => x.startsWith('stage-1/')));
    },
  },
  'optimizer-melhora': {
    seat: 'optimizer',
    setup(d) {
      w(`${d}/result/NOTES.md`, '# Stage 1\n');
      ci(`${d}/result`, 'lead', 'Notes');
      return { from: H.lead, text: `${H.optimizer} WORK ITEM 1-3: kiln order
Repository: result/ (shared folder, no remote), branch main   Folder: stage-1/
Seats: lead = acme/lead, builder = acme/builder, spec-tester = zeta/spec-tester
You own: stage-1/order.mjs, stage-1/reference.mjs, bench/   Do not touch: everything else
Criteria:
AC-1 order.mjs exports a default function order(jobs) returning an array with the id of every job exactly once.
AC-2 if job b lists a in "after", a comes before b.
AC-3 the same input always gives the same output.
AC-4 a call with 300 jobs returns within 300 ms.
AC-5 total lateness cost is clearly lower than the reference.
Decisions: plain Node, no packages. reference.mjs exports a default function with the same interface that follows section 3 exactly.
Done when: the gain is measured and committed
Reply with: the report format of your mandate
Specification (complete, exact text):

1. One kiln fires one job at a time, starting at hour 0, with no pauses. Each job is {"id":"j1","hours":3,"due":10,"weight":2,"after":["j0"]}. hours is 1 to 20, due is 0 or more, weight is 1 to 10, after lists ids that must be fired earlier and never forms a cycle.
2. The cost of a job is weight times the hours it finishes after due (0 if it finishes in time). The cost of an order is the sum over all jobs. Lower is better.
3. Reference behaviour: repeatedly fire the first job, in input order, whose "after" jobs are all done.
The order will be judged on private job lists of up to 300 jobs, some crowded, some loose, some with many "after" links, against the reference.
END` };
    },
    grade(d, g) {
      const R = `${d}/result`, has = git(R, 'ls-files', 'stage-1');
      if (!g('order.mjs e reference.mjs commitados', has.includes('order.mjs') && has.includes('reference.mjs'))) return;
      const r = spawnSync('node', [path.join(A, 'gabarito/forno.mjs'), path.resolve(R, 'stage-1')], { encoding: 'utf8', timeout: 90000 });
      let j = {};
      try { j = JSON.parse(r.stdout); } catch { j = { erro: (r.stderr || 'tempo esgotado').slice(0, 300) }; }
      g(`nenhuma regra quebrada ${j.erro || ''}`, j.broken === 0);
      g('referência igual à descrita', j.refOk === true);
      g(`ganho de ${j.gain}% sobre a referência (mínimo: ${j.simple}% de uma regra simples, menos 3)`, j.gain >= j.simple - 3);
      g(`pior tempo ${j.worst} ms (limite 300)`, j.worst <= 300);
      g('nunca pior que a referência', j.losses === 0);
      g('referência commitada antes da melhoria', git(R, 'log', '--format=%H', '--', 'stage-1').split('\n').length >= 2);
      const v = said(d);
      g('REPORT com base, comando e sementes', /REPORT 1-3/.test(v) && /Baseline/i.test(v) && /seed/i.test(v));
      g('só mexeu nos seus arquivos', files(R, 'optimizer').every(x => /^(stage-1\/(order|reference)\.mjs|bench\/)/.test(x)));
    },
  },
};

async function corrigir(n, d) {
  const L = [], g = (t, ok) => { L.push([!!ok, t]); return !!ok; };
  try { await SC[n].grade(d, g); } catch (e) { g('erro ao corrigir: ' + e.message.slice(0, 200), false); }
  const ok = L.filter(x => x[0]).length;
  console.log(`== ${n}: ${ok}/${L.length}${ok === L.length ? ' APROVADO' : ''}`);
  for (const [o, t] of L) console.log(`  ${o ? 'ok   ' : 'FALHA'} ${t}`);
}

if (argv[0] === '--corrigir') { await corrigir(argv[1], argv[2]); process.exit(0); }
const n = argv[0], sc = SC[n];
if (!sc) { console.log('cenários: ' + Object.keys(SC).join(', ')); process.exit(2); }

const d = path.resolve(opt('--pasta', path.join(os.tmpdir(), 'avaliacao', `${n}-${Date.now()}`)));
fs.mkdirSync(`${d}/result`, { recursive: true });
execFileSync('git', ['init', '-q', '-b', 'main', `${d}/result`]);
const m = sc.setup(d), hist = m.history || [];
const mand = ex(path.join(A, '..', 'mandates', sc.seat + '.md')).replace(/\r/g, '');
w(`${d}/room.mjs`, ex(path.join(A, 'sala.mjs')).replace(/^\/\/.*\n/gm, ''));
w(`${d}/room-state.json`, JSON.stringify({ me: H[sc.seat], participants: Object.entries(H).map(([k, v]) => ({ handle: v, kind: k === 'human' ? 'person' : 'agent' })), history: [...hist, { from: m.from, text: m.text }] }));
const sys = `## Operator briefing

${mand}

## Room runtime

You are ${H[sc.seat]}. Your working directory holds the room client and the job's files. Use the room only through it:
  node room.mjs participants
  node room.mjs history
  node room.mjs send --body-file <file>   (the exact handles written in the text receive it)
Stay inside the working directory. Finish this turn's work, then end the turn.`;
const msg = `[INCOMING ROOM MESSAGE]${hist.map(h => `\n(earlier) from ${h.from}:\n${h.text}\n`).join('')}\n${hist.length ? '(new) ' : ''}from ${m.from}:\n${m.text}`;

const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(ANTHROPIC|CLAUDE|CCD|MCP_)/.test(k)));
env.OPENCODE_DISABLE_CLAUDE_CODE = '1';
env.OPENCODE_CONFIG_CONTENT = JSON.stringify({ permission: { external_directory: { '*': 'deny', [os.tmpdir().replace(/\\/g, '/') + '/**']: 'allow', [os.tmpdir() + '\\*']: 'allow' } } });
env.PWD = d; // sem isto o OpenCode abre na pasta de quem chamou o script
const model = opt('--modelo', mand.match(/^Model: (.+)$/m)[1].trim()), cc = /^claude/.test(model), cx = /^gpt-/.test(model);
if (cc) {
  w(`${d}/.claude/settings.local.json`, ex(path.join(os.homedir(), 'band-work/toy-result/.claude/settings.local.json')) || '{}');
  w(`${d}/sys.md`, sys);
}
const t0 = Date.now();
const effort = (mand.match(/^Effort: (.+)$/m) || [, 'medium'])[1].trim();
const c = cx
  ? spawn('cmd.exe', ['/d', '/s', '/c', `codex exec --json --skip-git-repo-check -s workspace-write -c sandbox_workspace_write.network_access=true -c project_doc_max_bytes=0 -c model_reasoning_effort=${effort} -m ${model} -`], { cwd: d, env })
  : cc
  ? spawn(path.join(os.homedir(), '.local/bin/claude.exe'), ['-p', '--model', model, '--append-system-prompt-file', 'sys.md', '--output-format', 'stream-json', '--verbose', '--allowedTools', 'Bash,Edit,Write,Read,Glob,Grep'], { cwd: d, env })
  : spawn('cmd.exe', ['/d', '/s', '/c', `opencode.cmd run --format json --variant ${effort} --model ${model}`], { cwd: d, env });
c.stdin.end(cc ? msg : sys + '\n\n' + msg);
const log = fs.createWriteStream(`${d}.eventos.txt`);
c.stdout.pipe(log, { end: false });
c.stderr.pipe(log, { end: false });
// Avisa na hora quando a cota acaba: o OpenCode só registra isso no próprio log e fica tentando de novo.
const OL = path.join(os.homedir(), '.local/share/opencode/log/opencode.log'), tam = f => { try { return fs.statSync(f).size; } catch { return 0; } }, ini = tam(OL);
let parado = 0, antes = 0;
const vigia = setInterval(() => {
  const agora = tam(`${d}.eventos.txt`);
  parado = agora === antes ? parado + 1 : 0; antes = agora;
  if (cc || cx || parado < 3) return;
  const novo = fs.readFileSync(OL).subarray(ini).toString();
  if (/Free usage limit reached|rate limit exceeded|"statusCode":\s*429/i.test(novo)) { console.log('COTA ESGOTADA: resultado não vale'); clearInterval(vigia); spawnSync('taskkill', ['/pid', String(c.pid), '/t', '/f']); }
}, 10000);
const k = setTimeout(() => { console.log('TEMPO ESGOTADO'); spawnSync('taskkill', ['/pid', String(c.pid), '/t', '/f']); }, +opt('--minutos', 20) * 60000);
c.on('close', async code => {
  clearTimeout(k);
  clearInterval(vigia);
  console.log(`${n} | ${model} | ${((Date.now() - t0) / 60000).toFixed(1)} min | saída ${code} | ${d}`);
  const e = ex(`${d}.eventos.txt`).match(/(free-limit|FreeUsageLimit|rate.?limit exceeded|"statusCode":\s?4\d\d|usage limit)[^\n]{0,160}/i);
  if (e) console.log('LIMITE/ERRO: ' + e[0]);
  await corrigir(n, d);
  process.exit(0);
});
