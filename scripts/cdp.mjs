/**
 * Minimal Chrome DevTools Protocol client — ported from pesafi/scripts/cdp.mjs.
 * headless Chrome's --window-size does not control the CSS viewport used for
 * media queries on this machine (confirmed on both projects), so mobile
 * layouts must be verified through Emulation.setDeviceMetricsOverride
 * instead of a plain --headless --screenshot invocation.
 *
 * No dependencies — node's built-in WebSocket does the whole job.
 */

const PORT = Number(process.env.CDP_PORT ?? 9333)
const APP = process.env.LANDING_URL ?? 'http://localhost:5174'

export async function connect() {
  const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
  const target = targets.find((t) => t.type === 'page')
  if (!target) throw new Error(`No page target on :${PORT}. Is headless Chrome running?`)

  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }))

  let id = 0
  const pending = new Map()
  const errors = []
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    if (m.method === 'Runtime.exceptionThrown') {
      errors.push((m.params.exceptionDetails.exception?.description || '?').slice(0, 200))
      return
    }
    const entry = pending.get(m.id)
    if (!entry) return
    pending.delete(m.id)
    if (m.error) entry.reject(new Error(JSON.stringify(m.error)))
    else entry.resolve(m.result)
  })
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const i = ++id
      pending.set(i, { resolve, reject })
      ws.send(JSON.stringify({ id: i, method, params }))
    })

  await send('Runtime.enable')
  await send('Page.enable')

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

  return {
    send,
    sleep,
    errors,
    async eval(expression) {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
      if (r.exceptionDetails) {
        const d = r.exceptionDetails
        throw new Error(`page eval failed: ${(d.exception?.description || d.text || '?').slice(0, 300)}`)
      }
      return r.result.value
    },
    async goto(url = APP, settle = 2000) {
      await send('Page.navigate', { url })
      await sleep(settle)
    },
    async screenshot(file, clip) {
      const shot = await send('Page.captureScreenshot', {
        format: 'png',
        clip: clip ? { ...clip, scale: 1 } : undefined,
        captureBeyondViewport: !!clip,
      })
      const { writeFileSync } = await import('node:fs')
      writeFileSync(file, Buffer.from(shot.data, 'base64'))
      return file
    },
    close() {
      ws.close()
    },
  }
}

/** Emulate a handset. Defaults to a common 390×844. */
export const phone = (page, width = 390, height = 844) =>
  page.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 2,
    mobile: true,
  })

/** Reset to a desktop viewport. */
export const desktop = (page, width = 1440, height = 1024) =>
  page.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  })
