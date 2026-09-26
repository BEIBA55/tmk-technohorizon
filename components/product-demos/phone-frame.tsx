import { cn } from "@/lib/utils"
import s from "./showcase.module.css"

export function PhoneFrame({ children, className, compact }: { children: React.ReactNode; className?: string; compact?: boolean }) {
  return (
    <div className={cn(s.phoneWrap, className)}>
      <div className={cn(s.phone, compact && s.compactPhone)}>
        <div className={s.island} aria-hidden="true" />
        <div className={s.phoneScreen}>{children}</div>
      </div>
    </div>
  )
}
