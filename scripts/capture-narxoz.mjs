// Saves current public Narxoz Business School pages for the desktop-frame demo.
import { spawn } from "node:child_process"
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import os from "node:os"

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const profile = path.join(os.tmpdir(), `tmk-narxoz-${process.pid}`)
const browser = spawn(chrome, [
  "--headless=new", "--no-first-run", "--disable-gpu", "--hide-scrollbars",
  "--force-device-scale-factor=1", "--window-size=1280,800",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank",
], { stdio: "ignore" })
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
let socket

try {
  let port
  for (let i = 0; i < 100; i++) {
    try {
      port = Number((await readFile(path.join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0])
      break
    } catch { await sleep(100) }
  }
  if (!port) throw new Error("Chrome debugging port was not created")
  const pages = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json())
  socket = new WebSocket(pages.find((item) => item.type === "page").webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true })
    socket.addEventListener("error", reject, { once: true })
  })
  let nextId = 0
  const pending = new Map()
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data)
    if (!message.id) return
    const entry = pending.get(message.id)
    if (!entry) return
    pending.delete(message.id)
    if (message.error) entry.reject(new Error(message.error.message))
    else entry.resolve(message.result)
  })
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId
    pending.set(id, { resolve, reject })
    socket.send(JSON.stringify({ id, method, params }))
  })
  const evaluate = async (expression) => {
    const response = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })
    return response.result.value
  }

  await send("Page.enable")
  await send("Runtime.enable")
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false })

  for (const [slug, route] of [
    ["home", ""],
    ["mba", "/programs/mba"],
    ["about", "/about"],
    ["contacts", "/contacts"],
  ]) {
    await send("Page.navigate", { url: `https://nbs.narxoz.kz${route}` })
    for (let i = 0; i < 80; i++) {
      if (await evaluate("document.readyState === 'complete' && !!document.querySelector('h1')")) break
      await sleep(150)
    }
    await sleep(slug === "home" ? 3500 : 1400)
    await evaluate("document.fonts.ready")
    const result = await send("Page.captureScreenshot", { format: "jpeg", quality: 88, captureBeyondViewport: false })
    const file = path.resolve(`public/demos/narxoz-${slug}.jpg`)
    await writeFile(file, Buffer.from(result.data, "base64"))
    console.log(file)
  }
} finally {
  socket?.close()
  browser.kill("SIGTERM")
}
