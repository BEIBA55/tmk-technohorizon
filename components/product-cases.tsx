"use client"

import { Hand, Hexagon } from "lucide-react"
import { PhysTechDemo } from "@/components/product-demos/phystech-demo"
import { WorkflowDemo } from "@/components/product-demos/workflow-demo"
import { ExtraSpaceDemo } from "@/components/product-demos/extraspace-demo"
import { OiQaragaiCarousel } from "@/components/product-demos/oiqaragai-carousel"
import { NarxozSlides } from "@/components/product-demos/narxoz-slides"
import s from "@/components/product-demos/showcase.module.css"

function DemoHint() {
  return <p className={s.tryHint}><Hand size={23} strokeWidth={1.5} /><span>Нажмите на экран, чтобы изучить интерфейс</span></p>
}

function Waves() {
  return <svg className={s.waves} viewBox="0 0 1440 1700" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="case-wave" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="var(--case-wave-start, #101625)" /><stop offset=".5" stopColor="var(--case-wave-middle, #1c2b50)" /><stop offset="1" stopColor="var(--case-wave-end, #080c15)" /></linearGradient></defs><path d="M-200 550C280 20 620-80 1080 125S1640 240 1740 80V1150H-200Z" fill="url(#case-wave)" /><path d="M-170 850C180 450 750-210 1240 130S1580 500 1700 370V1500H-170Z" fill="var(--case-wave-2, #1b2946)" opacity=".35" /><path d="M-120 1120C330 670 880 20 1400 295S1650 600 1660 600V1600H-120Z" fill="var(--case-wave-3, #26365b)" opacity=".29" /><path d="M-180 1410C460 840 930 290 1440 430S1680 650 1700 690V1700H-180Z" fill="var(--case-wave-4, #354872)" opacity=".2" /><path d="M-100 1650C480 1180 980 580 1520 580V1700H-100Z" fill="var(--case-wave-5, #15223b)" opacity=".4" /></svg>
}

export function ProductCases({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2"
  return <section id="cases" className={s.section} aria-labelledby="cases-title">
    <div className={s.topGlow} aria-hidden="true" />
    <Waves />
    <div className={s.container}>
      <div className={s.intro}>
        <Heading id="cases-title">Продукты которые уже<br />{" "}работают</Heading>
        <p>Веб-сервисы и мобильные приложения для бизнеса</p>
      </div>

      <article id="case-phystech" className={`${s.case} ${s.phystech}`} aria-labelledby="phystech-title">
        <div className={s.projectTitle}><p className={s.eyebrow}>Edtech / AI-platform</p><h3 id="phystech-title"><span>LMS-платформа</span>PhysTech</h3></div>
        <div className={s.phoneStage}><PhysTechDemo /><DemoHint /></div>
        <div className={s.projectDescription}><h4>Единый центр управления школой.</h4><p>Всё, что нужно ученику: уроки, расписание и результаты. Понятный интерфейс помогает сосредоточиться на главном — знаниях.</p></div>
      </article>

      <article id="case-workflow" className={`${s.case} ${s.workflow}`} aria-labelledby="workflow-title">
        <div className={s.phoneStage}><WorkflowDemo /><DemoHint /></div>
        <div className={s.workflowCopy}><div className={s.projectTitle}><p className={s.eyebrow}>Proptech</p><h3 id="workflow-title"><Hexagon size={35} strokeWidth={1.6} aria-hidden="true" />Workflow</h3></div><p className={s.workflowLead}>Экосистема офиса, где бизнес получает пространство для роста. Полный контроль рабочего пространства в одном приложении.</p><p className={s.workflowDetail}>Бронирование переговорных, управление доступом, сервисное обслуживание и аналитика загрузки офиса для команд любого масштаба.</p></div>
      </article>

      <article id="case-extraspace" className={`${s.case} ${s.extraSpace}`} aria-labelledby="extraspace-title">
        <h3 id="extraspace-title" className={s.centerTitle}>Extra Space</h3>
        <div className={s.extraScene}><div className={s.cube} aria-hidden="true"><i /><i /><i /><span /></div><ExtraSpaceDemo /><div className={s.extraLabels} aria-hidden="true"><span><small>Self-storage сервис</small>Боксы для хранения</span><span>Онлайн-расчёт<br />нужной площади</span></div></div>
      </article>

      <article id="case-oiqaragai" className={`${s.case} ${s.resort}`} aria-labelledby="oiqaragai-title">
        <h3 id="oiqaragai-title" className={s.centerTitle}>Oi-Qaragai</h3>
        <OiQaragaiCarousel />
        <div className={s.caseFooter}><span>Tourism / HoReCa & landings</span><span>Платформа Oi-Qaragai</span></div>
      </article>

      <article id="case-narxoz" className={`${s.case} ${s.narxoz}`} aria-labelledby="narxoz-title">
        <h3 id="narxoz-title" className={s.centerTitle}>Narxoz Business School</h3><p className={s.centerEyebrow}>Edtech</p>
        <NarxozSlides />
      </article>
    </div>
  </section>
}
