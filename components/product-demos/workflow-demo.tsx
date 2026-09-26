"use client"

import { useState } from "react"
import Image from "next/image"
import { Activity, ArrowRight, Bell, Bot, Check, CheckCheck, ChevronRight, ClipboardList, DoorOpen, Flame, Grid2X2, Heart, Home, Lightbulb, MapPin, MessageSquare, Monitor, Thermometer, User, Users, Wrench } from "lucide-react"
import { PhoneFrame } from "./phone-frame"
import { AppShell, AppCard, AppNav, DemoNote, DetailRow } from "./demo-ui"
import u from "./demo-ui.module.css"

type Tab = "home" | "booking" | "requests" | "help" | "profile"
type Detail = { kind: "news" | "office" | "request" | "topic"; index: number } | { kind: "smart" | "health" | "tasks" | "notifications" }
const TABS = [
  { id: "home", label: "Главная", icon: Home },
  { id: "booking", label: "Бронь", icon: Grid2X2 },
  { id: "requests", label: "Заявки", icon: ClipboardList },
  { id: "help", label: "Сообщение", icon: MessageSquare },
  { id: "profile", label: "Профиль", icon: User },
] satisfies { id: Tab; label: string; icon: typeof Home }[]
const NEWS = [
  { tag: "ОФИС", title: "Пространство для новых идей", desc: "Комфортная среда для работы и встреч вашей команды.", text: "Открытое пространство, тихие кабинеты и переговорные помогают выстроить рабочий день. Узнать доступность комнат можно в разделе «Бронь».", planning: false },
  { tag: "КОМАНДА", title: "Встречаемся и делимся опытом", desc: "Новые знакомства, полезные встречи и общие проекты.", text: "В пятницу в общей зоне состоится встреча команды. Обсудим идеи и результаты недели. Участие свободное.", planning: true },
  { tag: "СЕРВИС", title: "Все сервисы под рукой", desc: "Рабочие вопросы решаются в одном приложении.", text: "Создавайте сервисные заявки, следите за их статусом и находите ответы на вопросы. Специалисты офиса помогут с техникой и повседневными задачами.", planning: false },
]
const OFFICES = [
  { name: "Головной офис", city: "Алматы", floor: "4 этаж", rooms: ["Переговорная А", "Переговорная B"], capacity: [6, 10] },
  { name: "Северный офис", city: "Алматы", floor: "2 этаж", rooms: ["Переговорная C", "Кабинет встреч"], capacity: [8, 4] },
]
const REQUESTS = [
  { id: 2401, service: "Техническая поддержка", title: "Замена картриджа", office: "Головной офис", status: "В работе", date: "16.09.2026", time: "09:14", text: "Принтер в переговорной B печатает бледно. Требуется замена чёрного картриджа.", done: false },
  { id: 2398, service: "Административные услуги", title: "Пропуск для гостя", office: "Головной офис", status: "Завершена", date: "15.09.2026", time: "16:30", text: "Пропуск подготовлен. Гость встретился с командой.", done: true },
  { id: 2395, service: "Клининг", title: "Уборка переговорной", office: "Северный офис", status: "Завершена", date: "14.09.2026", time: "12:10", text: "Переговорная подготовлена к следующей встрече.", done: true },
]
const TOPICS = [
  { title: "Бронирование комнат", text: "Доступные переговорные и ваши бронирования находятся во вкладке «Бронь». Выберите офис, чтобы посмотреть комнаты, вместимость и свободное время.", icon: DoorOpen },
  { title: "Сервисные заявки", text: "Все обращения собраны во вкладке «Заявки». В карточке видны статус, исполнитель и история работы над обращением.", icon: Wrench },
  { title: "Умный офис", text: "Раздел Smart Control показывает устройства вашего офиса: свет, климат и оборудование. В демо отображается пример их состояния.", icon: Home },
  { title: "Хелси-уведомления", text: "Health трекер помогает следить за активностью в течение рабочего дня. Здесь собраны шаги, перерывы и привычки.", icon: Heart },
]

function OfficePhoto({ planning = false }: { planning?: boolean }) {
  return <Image src={planning ? "/demos/workflow-planning.jpg" : "/demos/workflow-office.jpg"} alt="" fill sizes="300px" className={u.officePhoto} />
}

export function WorkflowDemo() {
  const [tab, setTab] = useState<Tab>("home")
  const [detail, setDetail] = useState<Detail | null>(null)
  const [allNews, setAllNews] = useState(false)
  const [bookingTab, setBookingTab] = useState(false)
  const [requestFilter, setRequestFilter] = useState("Все")
  const goTab = (next: Tab) => { setDetail(null); setTab(next) }
  let title = tab === "home" ? "Обзор дня" : tab === "booking" ? "Переговорные" : tab === "help" ? "Помощь" : TABS.find(item => item.id === tab)!.label
  let body: React.ReactNode
  const newsCard = (index: number) => <div key={index} className={u.newsCard}><button type="button" className={u.newsCover} onClick={() => setDetail({ kind: "news", index })}><OfficePhoto planning={NEWS[index].planning} /><span className={u.newsTag}>{NEWS[index].tag}</span><div className={u.newsCaption}><h5>{NEWS[index].title}</h5><p>{NEWS[index].desc}</p></div></button><div className={u.reactions} aria-label="Реакции на новость"><span><Heart size={13} />12</span><span><Flame size={13} />8</span><span><CheckCheck size={13} />5</span></div></div>

  if (detail?.kind === "news") {
    const news = NEWS[detail.index]; title = "Новости"
    body = <><div className={u.articleCover}><OfficePhoto planning={news.planning} /><span className={u.newsTag}>{news.tag}</span></div><h5 className={u.articleTitle}>{news.title}</h5><p className={u.articleDate}>16 сентября · Команда Workflow</p><p className={u.articleText}>{news.text}</p><DemoNote /></>
  } else if (detail?.kind === "office") {
    const office = OFFICES[detail.index]; title = office.name
    body = <><p className={u.subtle}>{office.city} · {office.floor}</p><p className={u.officeAvailability}>Доступно: 1 · Забронировано: 1</p>{office.rooms.map((room, i) => <AppCard key={room} className={u.roomCard}><div className={u.roomImage}><OfficePhoto /><span>{i === 0 ? "Свободна" : "Занята до 14:00"}</span></div><h5>{room}</h5><p>{office.floor} · до {office.capacity[i]} чел.</p><div className={u.roomFeatures}><span><Monitor size={12} />Экран</span><span><Users size={12} />{office.capacity[i]} мест</span></div></AppCard>)}<DemoNote>Просмотр переговорных. Бронирование доступно в приложении.</DemoNote></>
  } else if (detail?.kind === "request") {
    const request = REQUESTS[detail.index]; title = `Заявка #${request.id}`
    body = <><span className={`${u.badge} ${request.done ? u.successBadge : u.orangeBadge}`}>{request.status}</span><h5 className={u.articleTitle}>{request.title}</h5><p className={u.articleText}>{request.text}</p><AppCard><DetailRow label="Офис">{request.office}</DetailRow><DetailRow label="Создана">{request.date}, {request.time}</DetailRow><DetailRow label="Тип услуги">{request.service}</DetailRow></AppCard><h5 className={u.sectionLabel}>История заявки</h5><div className={u.timeline}><div><b>Заявка принята</b><span>{request.time} · Сервисная служба</span></div><div><b>Назначен исполнитель</b><span>Дежурный специалист</span></div>{request.done && <div><b>Работы завершены</b><span>Заявка закрыта</span></div>}</div><DemoNote /></>
  } else if (detail?.kind === "smart") {
    title = "Умный офис"
    body = <><p className={u.subtle}>Головной офис · Переговорная B</p><div className={u.climate}><Thermometer size={23} /><strong>22<span>°C</span></strong><p>Комфортная температура</p><span className={u.climateRing} /></div><div className={u.twoColumns}><AppCard><Lightbulb size={24} /><h5>Освещение</h5><p>Включено · 75%</p></AppCard><AppCard><Activity size={24} /><h5>Качество воздуха</h5><p>Хорошее · 480 ppm</p></AppCard></div><DemoNote>Состояние устройств показано для примера.</DemoNote></>
  } else if (detail?.kind === "health") {
    title = "Health трекер"
    body = <><p className={u.subtle}>Ваша активность сегодня</p><div className={`${u.climate} ${u.healthRing}`}><Heart size={22} /><strong>6 482</strong><p>из 8 000 шагов</p><span className={u.climateRing} /></div><div className={u.twoColumns}><AppCard><h5>Расстояние</h5><strong>4,5 км</strong></AppCard><AppCard><h5>Активность</h5><strong>42 мин</strong></AppCard></div><h5 className={u.sectionLabel}>Ритм дня</h5><AppCard><DetailRow label="Перерывы">3 из 4</DetailRow><DetailRow label="Вода">1,2 л</DetailRow></AppCard><DemoNote /></>
  } else if (detail?.kind === "tasks") {
    title = "Задачи"
    body = <><div className={u.period}>Среда, 16 сентября<span>2 задачи</span></div>{["Подготовить отчёт за неделю", "Синк с командой дизайна"].map((task, i) => <AppCard key={task}><div className={u.row}><span className={u.taskCheck} /><div><h5>{task}</h5><p>{i === 0 ? "До 18:00 · Аналитика" : "14:30 · Переговорная B"}</p></div></div></AppCard>)}<h5 className={u.sectionLabel}>Выполнено</h5><AppCard><div className={u.row}><span className={`${u.taskCheck} ${u.taskDone}`}><Check size={12} /></span><div><h5>Обновить презентацию</h5><p>Сегодня, 09:00</p></div></div></AppCard><DemoNote /></>
  } else if (detail?.kind === "notifications") {
    title = "Уведомления"
    body = <>{["По заявке #2401 назначен исполнитель", "Встреча команды начнётся в 14:30", "В офисе появилась новая переговорная"].map((text, i) => <AppCard key={text}><div className={u.row}><span className={u.roundIcon}><Bell size={17} /></span><div><h5>{text}</h5><p>{i === 0 ? "10 минут назад" : "Сегодня"}</p></div></div></AppCard>)}<DemoNote /></>
  } else if (detail?.kind === "topic") {
    const topic = TOPICS[detail.index]; title = "Помощь"
    body = <><div className={u.helpGreeting}><Bot size={29} /><h5>{topic.title}</h5></div><div className={u.chatBubble}>{topic.text}</div><DemoNote>Пример ответа помощника. Отправка сообщений отключена.</DemoNote></>
  } else if (tab === "home") {
    body = <><button type="button" className={u.newsLink} onClick={() => setAllNews(!allNews)}>{allNews ? "К обзору дня" : "Все новости"}<ArrowRight size={13} /></button><div className={`${u.newsRail} ${allNews ? u.newsExpanded : ""}`}>{NEWS.map((_, i) => newsCard(i))}</div><h5 className={u.sectionLabel}>Smart Control</h5><div className={u.smartGrid}><button type="button" onClick={() => setDetail({ kind: "smart" })}><span><Home size={25} /></span><strong>Управление<br />умным офисом</strong></button><button type="button" onClick={() => setDetail({ kind: "health" })}><span><Heart size={25} fill="currentColor" /></span><strong>Health трекер</strong></button></div><div className={u.sectionLabel}>Задачи <button type="button" className={u.inlineLink} onClick={() => setDetail({ kind: "tasks" })}>Все задачи <ArrowRight size={12} /></button></div><AppCard onClick={() => setDetail({ kind: "tasks" })}><div className={u.row}><h5>Прогресс дня</h5><span className={u.subtle}>5 из 7</span></div><div className={u.taskProgress}><span /></div><p>Осталось 2 задачи</p></AppCard></>
  } else if (tab === "booking") {
    body = <><div className={u.segmented}><button type="button" aria-pressed={!bookingTab} onClick={() => setBookingTab(false)}>Бронировать</button><button type="button" aria-pressed={bookingTab} onClick={() => setBookingTab(true)}>Мои бронирования</button></div>{bookingTab ? <><AppCard><span className={u.badge}>Подтверждено</span><h5 className={u.assignmentTitle}>Встреча команды</h5><p>Переговорная B · Головной офис</p><DetailRow label="Дата">16 сентября</DetailRow><DetailRow label="Время">14:30–15:30</DetailRow></AppCard><DemoNote /></> : <><p className={u.bookingHint}>Выберите офис для просмотра переговорных комнат</p><div className={u.officeGrid}>{OFFICES.map((office, i) => <button type="button" key={office.name} className={u.officeCard} onClick={() => setDetail({ kind: "office", index: i })}><div><OfficePhoto /><span>{office.city}</span></div><h5>{office.name}</h5><p><MapPin size={10} />{office.floor}</p><small>2 переговорные <ChevronRight size={12} /></small></button>)}</div><DemoNote>Выберите офис, чтобы посмотреть комнаты.</DemoNote></>}</>
  } else if (tab === "requests") {
    body = <><div className={u.segmented}>{["Все", "В работе", "Завершена"].map(filter => <button type="button" key={filter} aria-pressed={requestFilter === filter} onClick={() => setRequestFilter(filter)}>{filter === "Завершена" ? "Завершённые" : filter}</button>)}</div>{REQUESTS.map((request, i) => (requestFilter === "Все" || request.status === requestFilter) && <button type="button" key={request.id} className={u.requestCard} onClick={() => setDetail({ kind: "request", index: i })}><span className={u.requestImage}><Wrench size={22} /></span><div><div className={u.row}><strong>#{request.id}</strong><span>{request.status}</span></div><p>{request.service}</p><small>{request.office} · {request.date}</small></div><ChevronRight size={14} /></button>)}<DemoNote /></>
  } else if (tab === "help") {
    body = <><div className={u.helpTab}><MessageSquare size={14} />Чат-бот</div><div className={u.helpGreeting}><Bot size={32} /><h5>Выберите, с чем хотите работать</h5><p>Поможем разобраться в сервисах офиса</p></div>{TOPICS.map((topic, i) => <AppCard key={topic.title} onClick={() => setDetail({ kind: "topic", index: i })}><div className={u.row}><topic.icon size={20} /><h5 className={u.grow}>{topic.title}</h5><ChevronRight size={15} /></div></AppCard>)}</>
  } else {
    body = <><div className={u.profile}><span className={u.avatar}>ДО</span><h5>Данияр Омаров</h5><p>Сотрудник · TMK</p></div><AppCard><DetailRow label="Офис">Головной офис</DetailRow><DetailRow label="Компания">TMK Techno Horizon</DetailRow><DetailRow label="Отдел">Продуктовая команда</DetailRow><DetailRow label="ID">1042</DetailRow></AppCard><h5 className={u.sectionLabel}>Мой рабочий день</h5><AppCard onClick={() => setDetail({ kind: "tasks" })}><div className={u.row}><ClipboardList size={20} /><h5 className={u.grow}>Задачи</h5><span className={u.subtle}>2 активные</span><ChevronRight size={14} /></div></AppCard><DemoNote /></>
  }
  const noNav = !!detail || tab === "help"
  return <PhoneFrame><div className={`${u.app} ${u.office} ${tab === "booking" && (!detail || detail.kind === "office") ? u.bookingApp : ""} ${noNav ? u.detailMode : ""}`}>
    <AppShell title={title} onBack={detail ? () => setDetail(null) : tab === "help" ? () => goTab("home") : undefined} action={tab === "home" && !detail ? <button className={u.bellButton} type="button" aria-label="Уведомления" onClick={() => setDetail({ kind: "notifications" })}><Bell size={20} /><i /></button> : undefined} screenKey={detail ? JSON.stringify(detail) : tab}>{body}</AppShell>
    {!noNav && <AppNav tabs={TABS} current={tab} onChange={goTab} label="Разделы Workflow" />}
    <div className={u.homeIndicator} aria-hidden="true" />
  </div></PhoneFrame>
}
