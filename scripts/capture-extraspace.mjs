// A continuous walkthrough: home → storage format → box → rental options → price.
// Only read-only browsing and local calculator choices are recorded.
// Requires Google Chrome and ffmpeg; run: node scripts/capture-extraspace.mjs
import { spawn, execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import os from "node:os"

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const output = path.join(os.tmpdir(), `tmk-extraspace-flow-${process.pid}`)
const profile = path.join(os.tmpdir(), `tmk-extraspace-chrome-${process.pid}`)
await mkdir(output, { recursive: true })
const processChrome = spawn(chrome, ["--headless=new", "--no-first-run", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1280,800", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" })
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
let socket
let recording = false
let captureTask

try {
  let port
  for (let i = 0; i < 100; i++) {
    try { port = Number((await readFile(path.join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0]); break }
    catch { await sleep(100) }
  }
  if (!port) throw new Error("Chrome debugging port was not created")
  const pages = await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json())
  const page = pages.find(item => item.type === "page")
  if (!page) throw new Error("No Chrome page target")
  socket = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true })
    socket.addEventListener("error", reject, { once: true })
  })
  let nextId = 0
  const pending = new Map()
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data)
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
  const evaluate = async expression => {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
    return result.result.value
  }
  const waitFor = async (expression, label) => {
    for (let i = 0; i < 150; i++) {
      if (await evaluate(expression)) return
      await sleep(100)
    }
    throw new Error(`Timed out waiting for ${label}`)
  }
  const button = label => `[...document.querySelectorAll('button')].find(x => x.textContent.trim() === ${JSON.stringify(label)})`
  const option = label => `[...document.querySelectorAll('[role=option]')].find(x => x.textContent.includes(${JSON.stringify(label)}))`

  // Captures omit the OS pointer, so draw it at the actual dispatched mouse position.
  const cursorSource = `(() => {
    const mount = () => {
      if (document.getElementById('walkthrough-cursor')) return;
      const cursor = document.createElement('div'); cursor.id = 'walkthrough-cursor';
      cursor.style.cssText = 'position:fixed;left:-60px;top:-60px;width:24px;height:30px;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 2px 3px #0005)';
      cursor.innerHTML = '<svg width="24" height="30" viewBox="0 0 24 30"><path d="M3 2L21 18L12 19L8 27Z" fill="#fff" stroke="#164c3e" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      document.body.append(cursor);
      document.addEventListener('mousemove', e => { cursor.style.left = e.clientX+'px'; cursor.style.top = e.clientY+'px'; });
      document.addEventListener('mousedown', e => {
        const ring = document.createElement('div'); ring.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483646;border:2px solid #58bba0;border-radius:50%;width:36px;height:36px;left:'+(e.clientX-18)+'px;top:'+(e.clientY-18)+'px';
        document.body.append(ring); ring.animate([{transform:'scale(.3)',opacity:1},{transform:'scale(1.3)',opacity:0}],{duration:450}).onfinish=()=>ring.remove();
      });
    };
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded',mount,{once:true});
  })()`
  await send("Page.enable")
  await send("Runtime.enable")
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false })
  await send("Page.addScriptToEvaluateOnNewDocument", { source: cursorSource })
  await send("Page.navigate", { url: "https://extraspace.kz/" })
  await waitFor(`!!(${button("Выбрать склад")})`, "home page")
  await evaluate("document.fonts.ready")
  // Warm the actual page assets so slow image downloads do not interrupt the flow.
  await evaluate(`Promise.all(['/videos/individualnoe-hranenie-poster.jpg', '/assets/3m-KR3bvyxv.png'].map(src => new Promise((resolve, reject) => {
    const image = new Image();
    const timeout = setTimeout(() => reject(new Error('Image load timeout: '+src)), 30000);
    image.onload = () => { clearTimeout(timeout); resolve(); };
    image.onerror = () => { clearTimeout(timeout); reject(new Error('Image load failed: '+src)); };
    image.src = src;
  })))`)
  await sleep(1800)

  let mouse = { x: 1080, y: 650 }
  const moveMouse = async point => {
    const start = mouse
    for (let i = 1; i <= 12; i++) {
      const t = i / 12, eased = t * t * (3 - 2 * t)
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: start.x + (point.x - start.x) * eased, y: start.y + (point.y - start.y) * eased })
      await sleep(22)
    }
    mouse = point
  }
  const click = async (expression, label) => {
    await waitFor(`!!(${expression})`, label)
    const offscreen = await evaluate(`(() => {const el=${expression};const r=el.getBoundingClientRect();return r.top<80||r.bottom>780})()`)
    if (offscreen) {
      await evaluate(`(${expression}).scrollIntoView({behavior:'smooth',block:'center'})`)
      await sleep(700)
    }
    const rect = await evaluate(`(() => {const r=(${expression}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,width:r.width,height:r.height}})()`)
    if (!rect.width || !rect.height) throw new Error(`${label} has no visible hit area`)
    await moveMouse({ x: rect.x, y: rect.y })
    const clickedAt = performance.now()
    await send("Input.dispatchMouseEvent", { type: "mousePressed", x: rect.x, y: rect.y, button: "left", clickCount: 1 })
    await sleep(65)
    await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: rect.x, y: rect.y, button: "left", clickCount: 1 })
    return clickedAt
  }

  const frames = []
  const started = performance.now()
  const elapsed = () => (performance.now() - started) / 1000
  const cuts = []
  const chapters = [{ title: "Выбрать формат", detail: "Главная → индивидуальное хранение", start: 0 }]
  recording = true
  captureTask = (async () => {
    while (recording) {
      const tick = performance.now()
      const timestamp = elapsed()
      const result = await send("Page.captureScreenshot", { format: "jpeg", quality: 83, captureBeyondViewport: false })
      const file = `frame-${String(frames.length).padStart(5, "0")}.jpg`
      await writeFile(path.join(output, file), Buffer.from(result.data, "base64"))
      frames.push({ file, time: timestamp })
      await sleep(Math.max(0, 1000 / 24 - (performance.now() - tick)))
    }
  })()

  console.log("Recording: home and storage format")
  await sleep(1500)
  await click(button("Выбрать склад"), "home CTA")
  await sleep(1500)
  const transitionClick = await click("document.querySelector('a[href=\"/individual-storage\"]')", "individual storage format")
  await waitFor(`!!(${button("Подобрать бокс")})`, "individual storage page")
  await evaluate("document.fonts.ready")
  await waitFor("!!document.querySelector('video[poster]')", "storage page poster")
  cuts.push({ start: (transitionClick - started) / 1000 + 0.04, end: elapsed() })
  await sleep(1500)

  chapters.push({ title: "Подобрать бокс", detail: "Склад, площадь и выбор на схеме", start: Number(elapsed().toFixed(2)) })
  console.log("Recording: warehouse, area, box preview")
  await click(button("Подобрать бокс"), "open picker")
  await sleep(850)
  await click("[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Mega Tower Almaty'))", "warehouse menu")
  await sleep(600)
  await click(option("Комфорт Сити"), "Comfort City")
  await sleep(750)
  await click("document.querySelector('input[type=number]')", "box area")
  await evaluate("document.querySelector('input[type=number]').select()")
  await send("Input.insertText", { text: "3" })
  await sleep(450)
  await click(button("Найти"), "find matching boxes")
  await waitFor("document.body.innerText.includes('Найдено')", "matching boxes")
  await sleep(900)
  await click("[...document.querySelectorAll('svg text')].find(x=>x.textContent.trim()==='45')?.previousElementSibling", "box 45")
  await waitFor("document.body.innerText.includes('ЧТО ПОМЕЩАЕТСЯ')", "box preview")
  await waitFor("[...document.querySelectorAll('img')].some(x => x.alt.includes('Пример заполнения бокса') && x.complete && x.naturalWidth > 0)", "box image")
  await sleep(1800)
  await click(button("Взять бокс"), "select this box")
  await waitFor("document.body.innerText.includes('Стоимость в месяц')", "price preview")
  await sleep(600)

  chapters.push({ title: "Настроить хранение", detail: "Срок, перевозка и итоговая стоимость", start: Number(elapsed().toFixed(2)) })
  console.log("Recording: rental term, moving service, final price")
  await click("[...document.querySelectorAll('[role=combobox]')].find(x=>x.textContent.includes('1 месяц'))", "rental term")
  await sleep(550)
  await click(option("3 месяца"), "three-month term")
  await sleep(700)
  await click("document.querySelector('[role=switch]')", "moving service")
  await sleep(650)
  await moveMouse({ x: 1190, y: 740 })
  await sleep(2100)
  recording = false
  await captureTask
  const rawDuration = elapsed()
  const editedTime = time => time - cuts.reduce((sum, cut) => sum + Math.max(0, Math.min(time, cut.end) - cut.start), 0)
  const editedFrames = frames.filter(frame => !cuts.some(cut => frame.time >= cut.start && frame.time < cut.end)).map(frame => ({ ...frame, time: editedTime(frame.time) }))
  const duration = editedTime(rawDuration)

  // Preserve actual frame timing, including scroll/cursor animation and quiet holds.
  const lines = ["ffconcat version 1.0"]
  for (let i = 0; i < editedFrames.length; i++) {
    lines.push(`file '${editedFrames[i].file}'`, `duration ${((editedFrames[i+1]?.time ?? duration) - editedFrames[i].time).toFixed(6)}`)
  }
  lines.push(`file '${editedFrames.at(-1).file}'`)
  const concat = path.join(output, "frames.ffconcat")
  await writeFile(concat, lines.join("\n") + "\n")
  const metadata = { duration: Number(duration.toFixed(2)), steps: chapters.map(chapter => ({ ...chapter, start: Number(editedTime(chapter.start).toFixed(2)) })) }
  await writeFile(path.join(output, "timeline.json"), JSON.stringify({ ...metadata, cuts }, null, 2) + "\n")
  const video = path.resolve("public/demos/extraspace-flow.mp4")
  const encoder = spawn("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", concat, "-vf", "fps=24", "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-pix_fmt", "yuv420p", "-movflags", "+faststart", video], { stdio: "inherit" })
  await new Promise((resolve, reject) => encoder.on("exit", code => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))))
  metadata.duration = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", video], { encoding: "utf8" }).trim())
  metadata.revision = createHash("sha256").update(await readFile(video)).digest("hex").slice(0, 12)
  const poster = frames.find(frame => frame.time >= 2.8) ?? frames[0]
  await copyFile(path.join(output, poster.file), path.resolve("public/demos/extraspace-flow-poster.jpg"))
  await writeFile(path.resolve("public/demos/extraspace-flow.json"), JSON.stringify(metadata, null, 2) + "\n")
  console.log(JSON.stringify({ video, frames: frames.length, output, ...metadata }, null, 2))
} finally {
  recording = false
  await captureTask?.catch(() => {})
  socket?.close()
  processChrome.kill("SIGTERM")
}
