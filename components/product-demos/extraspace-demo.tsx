"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { DesktopFrame } from "./desktop-frame"
import s from "./showcase.module.css"
import flow from "@/public/demos/extraspace-flow.json"

const STEPS = flow.steps
const timeLabel = (seconds: number) => `0:${Math.floor(seconds).toString().padStart(2, "0")}`

export function ExtraSpaceDemo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(flow.duration)
  const [error, setError] = useState(false)
  const step = time >= STEPS[2].start ? 2 : time >= STEPS[1].start ? 1 : 0

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) video.pause() }, { threshold: 0.1 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  async function togglePlay() {
    const video = videoRef.current
    if (!video) return
    if (!video.paused) { video.pause(); return }
    if (finished) video.currentTime = 0
    setFinished(false)
    try { await video.play(); setError(false) } catch { setPlaying(false); setError(true) }
  }

  return <div className={s.videoLayout}>
    <div className={s.videoSteps}>{STEPS.map((item, i) => <div key={item.title} className={s.videoStep} data-active={i === step}><span>0{i + 1}</span><strong>{item.title}</strong><small>{item.detail}</small></div>)}</div>
    <div className={s.videoSurface}>
      <DesktopFrame variant="laptop" title="extraspace.kz">
        <video ref={videoRef} className={s.video} src={`/demos/extraspace-flow.mp4?v=${flow.revision}`} poster={`/demos/extraspace-flow-poster.jpg?v=${flow.revision}-formats`} preload="metadata" playsInline muted onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={event => setTime(event.currentTarget.currentTime)} onLoadedMetadata={event => setDuration(event.currentTarget.duration)} onEnded={() => { setPlaying(false); setFinished(true) }} onError={() => setError(true)} aria-label="Проход по Extra Space: главная, формат хранения, склад, бокс, срок и стоимость" />
        {!playing && <button type="button" className={s.videoPoster} onClick={togglePlay} aria-label={finished ? "Повторить сценарий Extra Space" : "Смотреть сценарий Extra Space"}><span className={s.playButton}>{finished ? <RotateCcw /> : <Play fill="currentColor" />}<span><strong>{finished ? "Ещё раз" : time > 0 ? "Продолжить" : "Как это работает"}</strong><small>Весь сценарий · {Math.round(flow.duration)} сек</small></span></span></button>}
      </DesktopFrame>
      <div className={s.videoControls}><button type="button" onClick={togglePlay} aria-label={playing ? "Пауза" : finished ? "Повторить видео" : "Воспроизвести видео"}>{playing ? <Pause size={12} /> : finished ? <RotateCcw size={12} /> : <Play size={12} fill="currentColor" />}</button><input type="range" min={0} max={duration} value={time} step={0.1} aria-label="Позиция видео Extra Space" aria-valuetext={`${timeLabel(time)} из ${timeLabel(duration)}`} onChange={event => { const next = Number(event.target.value); if (videoRef.current) videoRef.current.currentTime = next; setTime(next); setFinished(next >= duration) }} /><span>{timeLabel(time)} / {timeLabel(duration)}</span></div>
      {error && <p role="status" className="mt-3 text-xs">Не удалось воспроизвести видео. Попробуйте запустить его ещё раз.</p>}
    </div>
  </div>
}
