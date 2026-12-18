import assert from 'node:assert/strict'
import {timingSafeEqual} from 'node:crypto'
import worker from './worker.mjs'
// Node shim for Cloudflare's Web Crypto extension. No real HTTP calls.
crypto.subtle.timingSafeEqual = timingSafeEqual
const env={SPEC_TOKEN:'s'.repeat(40), OPT_TOKEN:'o'.repeat(40), GH_TOKEN:'mock',ENABLED:'yes'}
let calls=0, status=204
globalThis.fetch=async (url,opts)=>{
 calls++
 assert.equal(url,'https://api.github.com/repos/Ianseventeen/projeto-sepultura/actions/workflows/band-check.yml/dispatches')
 assert.equal(opts.headers.Authorization,'Bearer mock')
 assert.deepEqual(JSON.parse(opts.body),{ref:'main',inputs:{seat:calls===2?'optimizer':'spec-tester'}})
 return new Response(null,{status})
}
async function check(expected,seat='spec-tester',key=env.SPEC_TOKEN,overrides={},method='POST'){
 const req=new Request('https://test.invalid/wake/'+seat+'?ref=bad',{method,
 headers:{authorization:'Bearer '+key},body:method==='POST'?'private content':undefined})
 assert.equal((await worker.fetch(req,{...env,...overrides})).status,expected)
}
await check(404,'other')
await check(405,'optimizer','',{},'GET')
await check(401,'optimizer')
await check(401,'spec-tester','')
await check(503,'spec-tester',undefined,{ENABLED:'no'})
await check(503,'spec-tester',undefined,{GH_TOKEN:''})
await check(503,'spec-tester',undefined,{OPT_TOKEN:env.SPEC_TOKEN})
assert.equal(calls,0)
await check(202)
await check(202,'optimizer',env.OPT_TOKEN)
status=403
await check(502)
assert.equal(calls,3)
console.log('10 checks passed')
