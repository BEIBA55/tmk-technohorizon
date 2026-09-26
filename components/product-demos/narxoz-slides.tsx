"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DesktopFrame } from "./desktop-frame"
import s from "./showcase.module.css"

const PAGES = [
  { id: "home", label: "Главная", url: "nbs.narxoz.kz", image: "/demos/narxoz-home.jpg" },
  { id: "mba", label: "MBA", url: "nbs.narxoz.kz/programs/mba", image: "/demos/narxoz-mba.jpg" },
  { id: "about", label: "О школе", url: "nbs.narxoz.kz/about", image: "/demos/narxoz-about.jpg" },
  { id: "contacts", label: "Контакты", url: "nbs.narxoz.kz/contacts", image: "/demos/narxoz-contacts.jpg" },
] as const

export function NarxozSlides() {
  const [index, setIndex] = useState(0)
  const move = (direction: number) => setIndex(current => (current + direction + PAGES.length) % PAGES.length)
  return <div className={s.narxozStage} onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1) } }}>
    <DesktopFrame title={PAGES[index].url}><div className={s.pageImages}>{PAGES.map((page, i) => <Image key={page.id} src={page.image} alt={`Страница ${page.label} сайта Narxoz Business School`} fill sizes="(max-width: 760px) 85vw, 690px" className={s.pageImage} data-active={i === index} aria-hidden={i !== index} />)}</div></DesktopFrame>
    <div className={s.pageNavigation}><button type="button" onClick={() => move(-1)} className={s.roundButton} aria-label="Предыдущая страница"><ChevronLeft size={23} /></button><div className={s.pageTabs} aria-label="Страницы Narxoz Business School">{PAGES.map((page, i) => <button key={page.id} type="button" onClick={() => setIndex(i)} className={s.pageTab} aria-current={index === i ? "page" : undefined} aria-label={`Показать страницу: ${page.label}`}><span>{page.label}</span></button>)}</div><button type="button" onClick={() => move(1)} className={s.roundButton} aria-label="Следующая страница"><ChevronRight size={23} /></button></div>
    <span className="sr-only" aria-live="polite">Страница {index + 1} из {PAGES.length}: {PAGES[index].label}</span>
  </div>
}
