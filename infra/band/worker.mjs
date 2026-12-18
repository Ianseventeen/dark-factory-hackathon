const endpoint = 'https://api.github.com/repos/Ianseventeen/projeto-sepultura/actions/workflows/band-check.yml/dispatches'
const reply = status => new Response(null, {status})
export default {
 async fetch(request, env) {
  const match = /^\/wake\/(spec-tester|optimizer)$/.exec(new URL(request.url).pathname)
  if (!match) return reply(404)
  if (request.method !== 'POST') return reply(405)
  const seat = match[1]
  const key = seat === 'optimizer' ? env.OPT_TOKEN : env.SPEC_TOKEN
  if (!key || key.length < 32 || env.SPEC_TOKEN === env.OPT_TOKEN || !env.GH_TOKEN) return reply(503)
  const auth = request.headers.get('authorization') || ''
  const encode = s => new TextEncoder().encode(s)
  const a = encode(auth), b = encode('Bearer ' + key)
  if (a.length !== b.length || !crypto.subtle.timingSafeEqual(a,b)) return reply(401)
  // Never forward room content, query parameters or Band credentials.
  if (env.ENABLED !== 'yes') return reply(503)
  try {
   const result = await fetch(endpoint, {
    method:'POST', redirect:'error', signal:AbortSignal.timeout(8000),
    headers:{Authorization:'Bearer '+env.GH_TOKEN, Accept:'application/vnd.github+json',
      'User-Agent':'band-mandate-check','Content-Type':'application/json'},
    body:JSON.stringify({ref:'main',inputs:{seat}})
   })
   return reply(result.ok ? 202 : 502)
  } catch { return reply(502) }
 }
}
