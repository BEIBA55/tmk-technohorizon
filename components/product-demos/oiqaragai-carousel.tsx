"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ArrowRight, ChevronRight, MapPin, Menu } from "lucide-react"
import { PhoneFrame } from "./phone-frame"
import s from "./showcase.module.css"

const LANDINGS = [
  { id: "resort", name: "Курорт", caption: "Отдых начинается здесь", image: "/demos/oiqaragai-landscape.jpg", title: "Навстречу\nвпечатлениям", subtitle: "Oi-Qaragai Mountain Resort", detail: "Горы. Воздух. Свобода.", description: "Ваше маленькое путешествие — в любое время года.", location: "Горы Заилийского Алатау", alt: "Горы и лес курорта Oi-Qaragai", position: "35% center" },
  { id: "hotels", name: "Размещение", caption: "Остаться подольше", image: "/demos/oiqaragai-treehouses.jpg", title: "Просыпаться\nсреди сосен", subtitle: "Домики на деревьях", detail: "Ближе к тишине", description: "Уютные домики под кронами деревьев. Только вы и природа.", location: "Домики на деревьях", alt: "Домики на деревьях в Oi-Qaragai", position: "center" },
  { id: "gastro", name: "Гастрономия", caption: "Вкус путешествия", image: "/demos/oiqaragai-restaurant.jpg", title: "Моменты\nсо вкусом", subtitle: "Aport-Alatau", detail: "За одним столом", description: "Горный гриль-ресторан для тёплых встреч и долгих разговоров.", location: "Горный гриль-ресторан", alt: "Ресторан Aport-Alatau на горном курорте", position: "center" },
] as const

export function OiQaragaiCarousel() {
  const [index, setIndex] = useState(0)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const move = (direction: number) => setIndex(current => (current + direction + LANDINGS.length) % LANDINGS.length)
  return <div className={s.carousel} role="region" aria-roledescription="карусель" aria-label="Лендинги Oi-Qaragai" tabIndex={0} onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1) } }} onPointerDown={event => { pointer.current = { x: event.clientX, y: event.clientY } }} onPointerCancel={() => { pointer.current = null }} onPointerUp={event => { const start = pointer.current; pointer.current = null; if (!start) return; const dx = event.clientX - start.x; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) move(dx < 0 ? 1 : -1) }}>
    <div className={s.carouselStage}>{LANDINGS.map((landing, itemIndex) => {
      const offset = ((itemIndex - index + LANDINGS.length + 1) % LANDINGS.length) - 1
      return <div key={landing.id} className={s.carouselPhone} data-active={offset === 0} style={{ transform: `translateX(calc(${offset} * var(--carousel-spread))) scale(${offset === 0 ? 1 : .7})`, zIndex: offset === 0 ? 2 : 1, opacity: offset === 0 ? 1 : .64 }} aria-hidden={offset !== 0}><PhoneFrame compact><div className={s.resortLanding}>
        <div className={s.landingHero}><Image src={landing.image} alt={landing.alt} fill sizes="300px" className={s.landingPhoto} style={{ objectPosition: landing.position }} draggable={false} /><div className={s.landingShade} />
          <div className={s.landingTop} aria-hidden="true"><Image src="/demos/oiqaragai-logo.svg" alt="" width={24} height={31} /><span>Oi-Qaragai<small>MOUNTAIN RESORT</small></span><Menu size={15} /></div>
          <div className={s.landingTitle}><span>{landing.subtitle}</span><p>{landing.title}</p><small><MapPin size={8} />{landing.location}</small></div>
        </div>
        <div className={s.landingFooter}><span>0{itemIndex + 1} / ОТКРЫВАЯ OI-QARAGAI</span><strong>{landing.detail}</strong><p>{landing.description}</p><div aria-hidden="true"><i /><i /><i /><ArrowRight size={15} /></div></div>
      </div></PhoneFrame></div>
    })}</div>
    <div className={s.carouselControls}><button type="button" onClick={() => move(-1)} className={s.roundButton} aria-label="Предыдущий лендинг"><ChevronLeft size={22} /></button><div className={s.carouselCaption} aria-live="polite"><small>0{index + 1} / 03 · {LANDINGS[index].name}</small><strong>{LANDINGS[index].caption}</strong></div><button type="button" onClick={() => move(1)} className={s.roundButton} aria-label="Следующий лендинг"><ChevronRight size={22} /></button></div>
    <div className={s.carouselDots}>{LANDINGS.map((landing, i) => <button key={landing.id} type="button" onClick={() => setIndex(i)} aria-label={`Показать: ${landing.name}`} aria-current={index === i ? "true" : undefined} />)}</div>
  </div>
}
