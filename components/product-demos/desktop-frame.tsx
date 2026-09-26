import { LockKeyhole, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import s from "./showcase.module.css"

export function DesktopFrame({ children, className, variant = "browser", title = "tmk.kz" }: { children: React.ReactNode; className?: string; variant?: "browser" | "laptop"; title?: string }) {
  return <div className={cn(s.desktop, variant === "laptop" && s.laptop, className)}><div className={s.desktopShell}><div className={s.browserBar}><div className={s.trafficLights} aria-hidden="true"><i /><i /><i /></div><div className={s.browserAddress}><LockKeyhole size={8} />{title}</div><Plus aria-hidden="true" /></div><div className={s.desktopScreen}>{children}</div></div>{variant === "laptop" && <div className={s.laptopBase} aria-hidden="true" />}</div>
}
