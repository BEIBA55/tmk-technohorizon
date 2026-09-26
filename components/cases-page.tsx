"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react"
import { ProductCases } from "@/components/product-cases"
import { ContactRequestDialog } from "@/components/contact-request-dialog"
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, CONTACT_REQUEST_EMAIL, TELEGRAM_CHAT_URL } from "@/lib/contact"
import s from "./cases-page.module.css"

function CaseLogo() {
  return <Link href="/" className={s.logo} aria-label="TMK Techno Horizon — на главную"><strong>TM<span>K</span></strong><span>Techno<br />Horizon</span></Link>
}

function DigitalAssistant() {
  return <div className={s.artwork} aria-hidden="true"><div className={s.artGrid} /><div className={s.artOrbits}><i /><i /><i /></div><svg viewBox="0 0 440 340" className={s.bot}><defs><linearGradient id="bot-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a0e9ff" /><stop offset=".22" stopColor="#278dbe" /><stop offset=".47" stopColor="#c2f2ff" /><stop offset=".6" stopColor="#125877" /><stop offset="1" stopColor="#6ad6f6" /></linearGradient><filter id="bot-glow"><feGaussianBlur stdDeviation="5" /></filter></defs><g fill="none" stroke="#4bcbff" opacity=".2"><path d="M0 80H65L120 140M440 70H375L330 120M0 270H100L145 230M440 290H350L300 245" /><path d="M100 0V60L170 110M370 0V65L300 120M240 340V260" /></g><g transform="translate(105 70) rotate(-8 110 100)"><path d="M54 27H176L209 55V148L184 178H143L105 212V178H53L24 151V58Z" fill="#42cafa" opacity=".4" filter="url(#bot-glow)" /><path d="M54 27H176L209 55V148L184 178H143L105 212V178H53L24 151V58Z" fill="#091728" stroke="url(#bot-metal)" strokeWidth="12" strokeLinejoin="round" /><path d="M75 49H156M42 77V123M190 77V123" stroke="#b0eaff" strokeWidth="3" strokeLinecap="round" opacity=".7" /><path d="M9 85H22V124H9Q0 124 0 115V94Q0 85 9 85M213 85H226Q235 85 235 94V115Q235 124 226 124H213" fill="url(#bot-metal)" /><rect x="47" y="66" width="137" height="79" rx="24" fill="#060d18" stroke="#204460" strokeWidth="2" /><rect x="65" y="88" width="29" height="21" rx="10" fill="#8be9ff" /><rect x="139" y="88" width="29" height="21" rx="10" fill="#8be9ff" /><path d="M104 126Q117 134 130 126" fill="none" stroke="#4faace" strokeWidth="4" strokeLinecap="round" /><path d="M115 23V5" stroke="url(#bot-metal)" strokeWidth="7" /><circle cx="115" cy="0" r="9" fill="#6ce4ff" /></g></svg><span className={s.artCorner}>TECHNO HORIZON / DIGITAL SOLUTIONS</span></div>
}

export function CasesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <div className={s.page}>
    <header className={s.header}><nav aria-label="Основная навигация"><CaseLogo /><div className={s.navLinks}><Link href="/#services">Услуги</Link><Link href="/#process">Процесс</Link><a href="#cases" aria-current="page">Кейсы <ChevronDown size={12} /></a><Link href="/">О компании</Link></div><a href="#contact" className={s.contactLink}>Связаться с нами</a><button className={s.menuButton} type="button" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} aria-controls="cases-mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button></nav>{menuOpen && <div id="cases-mobile-menu" className={s.mobileMenu}><Link href="/#services" onClick={closeMenu}>Услуги</Link><Link href="/#process" onClick={closeMenu}>Процесс</Link><a href="#cases" onClick={closeMenu}>Кейсы</a><a href="#contact" onClick={closeMenu}>Связаться с нами</a></div>}</header>
    <main><ProductCases standalone /><section id="contact" className={s.contactSection}><div className={s.contactCard}><ContactRequestDialog inline className={s.contactForm} /><DigitalAssistant /></div></section></main>
    <footer className={s.footer}><div className={s.footerIntro}><p>Создаём сайты, веб-платформы и мобильные приложения — от идеи до запуска и роста.</p><span>Мы в соцсетях</span><a href={TELEGRAM_CHAT_URL} target="_blank" rel="noreferrer" aria-label="TMK в Telegram"><ArrowUpRight size={20} /></a><div className={s.footerWordmark} aria-hidden="true">TMK</div></div><div className={s.footerMain}><CaseLogo /><div className={s.footerColumns}><div><h4>Навигация</h4><Link href="/#services">Услуги</Link><a href="#cases">Кейсы</a><Link href="/#process">Процесс</Link><Link href="/">О компании</Link><a href="#contact">Контакты</a></div><div><h4>Контакты</h4><span>г. Алматы, Республика Казахстан</span><a href={`mailto:${CONTACT_REQUEST_EMAIL}`}>{CONTACT_REQUEST_EMAIL}</a><a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a></div><div><h4>Давайте обсудим</h4><a href="#contact">Ваш будущий проект <ArrowUpRight size={11} /></a><a href={TELEGRAM_CHAT_URL} target="_blank" rel="noreferrer">Написать в Telegram</a></div></div><p className={s.copyright}>© {new Date().getFullYear()} TMK Techno Horizon. Все права защищены.</p></div></footer>
    <a className={s.callButton} href={`tel:${CONTACT_PHONE_TEL}`} aria-label="Позвонить в TMK"><Phone size={20} /></a>
  </div>
}
