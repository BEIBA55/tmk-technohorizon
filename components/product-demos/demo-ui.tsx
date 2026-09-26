import { BatteryFull, ChevronLeft, Signal, Wifi, type LucideIcon } from "lucide-react"
import u from "./demo-ui.module.css"

export function AppShell({ title, subtitle, onBack, action, children, screenKey }: { title?: string; subtitle?: string; onBack?: () => void; action?: React.ReactNode; children: React.ReactNode; screenKey: string }) {
  return <div className={u.shell}>
    <div className={u.statusBar} aria-hidden="true"><span>9:41</span><div><Signal size={11} /><Wifi size={11} /><BatteryFull size={14} /></div></div>
    <div className={u.appBody} key={screenKey}>
      {title && <header className={u.appHeader}>{onBack && <button onClick={onBack} type="button" aria-label="Назад"><ChevronLeft size={20} /></button>}<div><h4>{title}</h4>{subtitle && <p>{subtitle}</p>}</div>{action}</header>}
      {children}
    </div>
  </div>
}

export function AppCard({ children, onClick, className = "" }: { children: React.ReactNode; onClick?: () => void; className?: string }) {
  const Component = onClick ? "button" : "div"
  return <Component type={onClick ? "button" : undefined} className={`${u.card} ${className}`} onClick={onClick}>{children}</Component>
}

export function AppNav<T extends string>({ tabs, current, onChange, label }: { tabs: { id: T; label: string; icon: LucideIcon }[]; current: T; onChange: (tab: T) => void; label: string }) {
  return <nav className={u.nav} aria-label={label}>{tabs.map(({ id, label: title, icon: Icon }) => <button type="button" key={id} onClick={() => onChange(id)} aria-label={title} title={title} aria-current={current === id ? "page" : undefined}><Icon size={20} strokeWidth={current === id ? 2.3 : 1.8} /><span>{title}</span></button>)}</nav>
}

export function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className={u.detailRow}><span>{label}</span><strong>{children}</strong></div>
}

export function DemoNote({ children = "Демонстрационные данные · только просмотр" }: { children?: React.ReactNode }) {
  return <p className={u.readOnly}>{children}</p>
}
