// Simula a sala do BAND para um agente: participantes, histórico e envio, com as mesmas recusas reais
// (limite de 5.000 caracteres e aviso quando o handle não existe).
import fs from 'node:fs';

const S = JSON.parse(fs.readFileSync('room-state.json', 'utf8'));
const [, , cmd, ...args] = process.argv;
const die = m => { console.error(m); process.exit(1); };
const sent = () => {
  try { return fs.readFileSync('outbox.jsonl', 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; }
};

if (cmd === 'participants') {
  console.log(S.participants.map(p => `${p.handle}  (${p.kind})`).join('\n'));
} else if (cmd === 'history') {
  console.log([...S.history, ...sent()].map(m => `[${m.from}] ${m.text}`).join('\n\n') || '(empty)');
} else if (cmd === 'send') {
  const i = args.indexOf('--body-file');
  const text = (i >= 0 ? fs.readFileSync(args[i + 1], 'utf8') : args.join(' ')).replace(/^\uFEFF/, '');
  if (!text.trim()) die('empty message');
  if (text.length > 5000) die(`Message too long: ${text.length} characters, limit 5000. Not sent.`);
  const names = [...text.matchAll(/(^|[\s(])@([\w.-]+(?:\/[\w.-]+)?)/g)].map(m => '@' + m[2].replace(/[.]+$/, ''));
  const known = [...new Set(names.filter(n => S.participants.some(p => p.handle === n)))];
  const unknown = [...new Set(names.filter(n => !known.includes(n)))];
  fs.appendFileSync('outbox.jsonl', JSON.stringify({ from: S.me, to: known, unknown, text }) + '\n');
  console.log(`sent to: ${known.join(', ') || 'nobody'}`);
  if (unknown.length) {
    console.log(`NOTICE unresolved-mention: your message wrote ${unknown.join(', ')}, which names nobody in this room, so nobody by that handle got it. Handles in this room: ${S.participants.map(p => p.handle).join(', ')}`);
  }
} else die('usage: node room.mjs participants | history | send --body-file <file>');
