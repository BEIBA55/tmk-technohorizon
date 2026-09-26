"use client"

import { useState } from "react"
import { Award, BookOpen, Calendar, Check, ChevronRight, Clock3, FileText, GraduationCap, Grid2X2, Home, List, MapPin, QrCode, ScanLine, User, Users } from "lucide-react"
import { PhoneFrame } from "./phone-frame"
import { AppShell, AppCard, AppNav, DemoNote, DetailRow } from "./demo-ui"
import u from "./demo-ui.module.css"

type Tab = "home" | "schedule" | "homework" | "grades" | "profile"
type Detail = { kind: "lesson"; index: number; day: number } | { kind: "homework" | "subject"; index: number } | { kind: "scan" }
const TABS = [
  { id: "home", label: "Главная", icon: Home },
  { id: "schedule", label: "Расписание", icon: Calendar },
  { id: "homework", label: "Задания", icon: FileText },
  { id: "grades", label: "Оценки", icon: BookOpen },
  { id: "profile", label: "Я", icon: User },
] satisfies { id: Tab; label: string; icon: typeof Home }[]
const LESSONS = [
  { subject: "Математика", topic: "Умножение многозначных чисел", time: "08:30", end: "09:10", room: "204", teacher: "Айгерим Болатовна", short: "Айгерим Б.", grade: "5", average: "4.7" },
  { subject: "Английский язык", topic: "My favourite activities", time: "09:20", end: "10:00", room: "312", teacher: "Линда Ахметова", short: "Линда А.", grade: "4", average: "4.5" },
  { subject: "Чтение", topic: "Главная мысль произведения", time: "10:20", end: "11:00", room: "207", teacher: "Алия Нурланова", short: "Алия Н.", grade: "", average: "5.0" },
  { subject: "Естествознание", topic: "Как устроена Солнечная система", time: "11:10", end: "11:50", room: "304", teacher: "Дина Касымова", short: "Дина К.", grade: "", average: "4.6" },
  { subject: "Музыка", topic: "Музыка родного края", time: "12:30", end: "13:10", room: "110", teacher: "Серик Тулегенов", short: "Серик Т.", grade: "", average: "4.8" },
]
const HOMEWORK = [
  { subject: 0, title: "Умножение и деление", due: "17 сентября, 18:00", text: "Решите задачи № 145–148 на странице 42. Запишите решение и проверьте результат обратным действием.", done: false },
  { subject: 2, title: "Работа с текстом", due: "18 сентября, 18:00", text: "Прочитайте рассказ на страницах 28–31. Составьте план и определите главную мысль произведения.", done: false },
  { subject: 1, title: "My school day", due: "15 сентября, 18:00", text: "Опишите свой школьный день в пяти предложениях. Используйте слова из раздела My day.", done: true },
]
const DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт"]
const FULL_DAYS = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница"]

export function PhysTechDemo() {
  const [tab, setTab] = useState<Tab>("home")
  const [detail, setDetail] = useState<Detail | null>(null)
  const [day, setDay] = useState(2)
  const [weekView, setWeekView] = useState(false)
  const [doneHomework, setDoneHomework] = useState(false)
  const goTab = (next: Tab) => { setDetail(null); setTab(next) }
  const openLesson = (index: number, lessonDay = 2) => setDetail({ kind: "lesson", index, day: lessonDay })
  const todayLessons = day === 4 ? LESSONS.slice(0, 3) : LESSONS
  let title = tab === "home" ? "Привет, Айкоркем!" : TABS.find(item => item.id === tab)!.label
  let subtitle: string | undefined = tab === "home" ? "Среда, 16 сентября" : undefined
  let body: React.ReactNode

  const lessonRow = (index: number, isLast: boolean) => {
    const lesson = LESSONS[index]
    return <button key={lesson.subject} type="button" className={u.schoolLessonRow} data-last={isLast} onClick={() => openLesson(index)}>
      <span><strong>{lesson.subject}</strong><small>{lesson.time} – {lesson.end} · каб. {lesson.room}</small><em>{lesson.short}</em></span>
      {lesson.grade && <b className={u.gradeChip}>{lesson.grade}</b>}
    </button>
  }

  if (detail?.kind === "lesson") {
    const lesson = LESSONS[detail.index]
    const finished = detail.day < 2 || (detail.day === 2 && detail.index < 2)
    const current = detail.day === 2 && detail.index === 2
    title = "Карточка урока"; subtitle = `${FULL_DAYS[detail.day]}, ${14 + detail.day} сентября`
    body = <><div className={u.lessonHero}><div className={u.row}><span className={u.lessonStatus}>{current ? "Сейчас" : finished ? "Завершён" : "Предстоит"}</span><span>{lesson.time} – {lesson.end}</span></div><h5>{lesson.subject}</h5><p><Users />4 «Б» класс</p><p><MapPin />Кабинет {lesson.room}</p><p><User />{lesson.teacher}</p></div><h5 className={u.sectionLabel}>Тема урока</h5><AppCard><h5>{lesson.topic}</h5><p>Изучаем тему, разбираем примеры и закрепляем знания на практике.</p></AppCard><h5 className={u.sectionLabel}>Материалы и задания</h5><AppCard><div className={u.row}><FileText size={20} /><div className={u.grow}><h5>Материалы урока</h5><p>Конспект · 2 страницы</p></div><span className={u.subtle}>PDF</span></div></AppCard><AppCard><DetailRow label="Посещаемость">{finished || current ? <span className={u.success}><Check size={11} /> Присутствует</span> : "Урок ещё не начался"}</DetailRow><DetailRow label="Оценка">{finished && lesson.grade ? lesson.grade : "Пока не выставлена"}</DetailRow></AppCard><DemoNote /></>
  } else if (detail?.kind === "homework") {
    const work = HOMEWORK[detail.index]
    title = "Домашнее задание"; subtitle = LESSONS[work.subject].subject
    body = <><div className={u.assignmentHero}><span className={`${u.badge} ${work.done ? u.successBadge : ""}`}>{work.done ? "Выполнено" : "К выполнению"}</span><h5>{work.title}</h5><p><Clock3 size={12} />До {work.due}</p></div><h5 className={u.sectionLabel}>Задание</h5><AppCard><p>{work.text}</p></AppCard><h5 className={u.sectionLabel}>Материалы</h5><AppCard><div className={u.row}><FileText size={21} /><div><h5>Учебник · {LESSONS[work.subject].subject}</h5><p>Материалы к заданию</p></div></div></AppCard>{work.done && <AppCard><DetailRow label="Оценка"><b className={u.gradeChip}>5</b></DetailRow><p>Отличная работа! Все предложения составлены верно.</p></AppCard>}<DemoNote>В демо можно посмотреть задание и результат проверки.</DemoNote></>
  } else if (detail?.kind === "subject") {
    const lesson = LESSONS[detail.index]
    title = lesson.subject; subtitle = "I четверть · 2026–2027"
    body = <><AppCard className={u.gradeSummary}><span>Средний балл</span><strong>{lesson.average}</strong><small>Отличный результат</small></AppCard><h5 className={u.sectionLabel}>Последние оценки</h5><AppCard>{[5, 4, 5, 5].map((grade, i) => <div key={i} className={u.schoolLessonRow}><span><strong>{i === 0 ? "Работа на уроке" : i === 1 ? "Домашнее задание" : "Самостоятельная работа"}</strong><small>{16 - i * 2} сентября</small></span><b className={u.gradeChip}>{lesson.average === "5.0" ? 5 : grade}</b></div>)}</AppCard><DemoNote /></>
  } else if (detail?.kind === "scan") {
    title = "Отметиться на уроке"; subtitle = "Сканирование QR-кода"
    body = <><div className={u.scannerPreview}><ScanLine size={115} strokeWidth={.8} /><span>QR-код учителя</span></div><AppCard><h5>Чтение · 10:20–11:00</h5><p>В мобильном приложении ученик сканирует код учителя и отмечает своё присутствие.</p></AppCard><DemoNote>Камера и отметка посещения доступны в приложении.</DemoNote></>
  } else if (tab === "home") {
    body = <><button type="button" className={u.scanTile} onClick={() => setDetail({ kind: "scan" })}><span><QrCode size={21} /></span><div><strong>Отметиться на уроке</strong><small>Сканируйте QR-код учителя</small></div><ChevronRight size={18} /></button><h5 className={u.sectionLabel}>Сегодня</h5><AppCard className={u.lessonList}>{LESSONS.map((_, i) => lessonRow(i, i === LESSONS.length - 1))}<button className={u.textButton} type="button" onClick={() => goTab("schedule")}>Показать всё расписание</button></AppCard><h5 className={u.sectionLabel}>Оценки</h5><AppCard onClick={() => goTab("grades")}><div className={u.row}><span className={u.roundIcon}><Award size={20} /></span><div className={u.grow}><h5>Оценки по предметам</h5><p>Математика — 5, работа на уроке</p></div><ChevronRight size={17} /></div></AppCard></>
  } else if (tab === "schedule") {
    body = <><div className={u.scheduleToolbar}><span>14 – 18 сентября</span><div><button type="button" aria-label="Расписание на день" aria-pressed={!weekView} onClick={() => setWeekView(false)}><List size={15} /></button><button type="button" aria-label="Расписание на неделю" aria-pressed={weekView} onClick={() => setWeekView(true)}><Grid2X2 size={14} /></button></div></div><div className={u.dateStrip}>{DAYS.map((label, i) => <button type="button" key={label} aria-pressed={day === i} onClick={() => setDay(i)}><span>{label}</span><b>{14 + i}</b></button>)}</div>{weekView ? <div className={u.weekGrid}><div className={u.weekGridRow}><small>Время</small>{DAYS.map(d => <strong key={d}>{d}</strong>)}</div>{LESSONS.map((lesson, i) => <div className={u.weekGridRow} key={lesson.subject}><small>{lesson.time}</small>{DAYS.map((d, j) => j === 4 && i > 2 ? <span key={d}>—</span> : <button type="button" key={d} aria-label={`${d}, ${14 + j} сентября, ${lesson.subject}, ${lesson.time}`} onClick={() => openLesson(i, j)}>{lesson.subject.split(" ")[0]}</button>)}</div>)}</div> : <>{todayLessons.map((lesson, i) => <AppCard key={lesson.subject} className={u.scheduleCard} onClick={() => openLesson(i, day)}><div className={u.row}><span className={u.subtle}>{i + 1} урок · {lesson.time}–{lesson.end}</span>{day === 2 && i === 2 && <span className={u.nowBadge}>Сейчас</span>}</div><h5>{lesson.subject}</h5><p><MapPin size={11} />каб. {lesson.room}<span>· {lesson.short}</span></p></AppCard>)}</>}</>
  } else if (tab === "homework") {
    body = <><div className={u.segmented}><button type="button" aria-pressed={!doneHomework} onClick={() => setDoneHomework(false)}>К выполнению · 2</button><button type="button" aria-pressed={doneHomework} onClick={() => setDoneHomework(true)}>Выполнено · 1</button></div>{HOMEWORK.map((work, i) => work.done === doneHomework && <AppCard key={work.title} onClick={() => setDetail({ kind: "homework", index: i })}><div className={u.row}><span className={u.subjectLabel}>{LESSONS[work.subject].subject}</span><span className={`${u.badge} ${work.done ? u.successBadge : ""}`}>{work.done ? "Выполнено" : "К выполнению"}</span></div><h5 className={u.assignmentTitle}>{work.title}</h5><div className={u.row}><p>До {work.due}</p><ChevronRight size={14} /></div></AppCard>)}</>
  } else if (tab === "grades") {
    body = <><div className={u.period}>I четверть <span>2026–2027</span></div>{LESSONS.map((lesson, i) => <AppCard key={lesson.subject} onClick={() => setDetail({ kind: "subject", index: i })}><div className={u.row}><div className={u.grow}><h5>{lesson.subject}</h5><div className={u.miniGrades}>{[5, 5, 4, 5].map((grade, j) => <span key={j}>{lesson.average === "5.0" ? 5 : grade}</span>)}</div></div><strong className={u.subjectAverage}>{lesson.average}</strong><ChevronRight size={14} /></div></AppCard>)}</>
  } else {
    title = "Я"
    body = <><div className={u.profile}><span className={u.avatar}>АС</span><h5>Айкоркем Сапарова</h5><p>4 «Б» · PhysTech</p></div><h5 className={u.sectionLabel}>О тебе</h5><AppCard><DetailRow label="Класс">4 «Б»</DetailRow><DetailRow label="Учебный год">2026–2027</DetailRow><DetailRow label="Посещаемость за месяц">96%</DetailRow></AppCard><h5 className={u.sectionLabel}>Школа</h5><AppCard><div className={u.row}><GraduationCap size={22} /><div><h5>PhysTech School</h5><p>Классный руководитель</p><p>Айгерим Болатовна</p></div></div></AppCard><DemoNote /></>
  }

  return <PhoneFrame><div className={`${u.app} ${u.school} ${detail ? u.detailMode : ""}`}>
    <AppShell title={title} subtitle={subtitle} onBack={detail ? () => setDetail(null) : undefined} screenKey={detail ? JSON.stringify(detail) : tab}>{body}</AppShell>
    {!detail && <div className={u.schoolBottom}><button className={u.currentLesson} type="button" onClick={() => openLesson(2)}><Clock3 size={16} /><div><strong>Текущий урок</strong><span>Чтение · 10:20–11:00</span></div><ChevronRight size={17} /></button><AppNav tabs={TABS} current={tab} onChange={goTab} label="Разделы PhysTech" /></div>}
    <div className={u.homeIndicator} aria-hidden="true" />
  </div></PhoneFrame>
}
