import type { Metadata } from "next"
import { CasesPage } from "@/components/cases-page"

export const metadata: Metadata = {
  title: "Кейсы — TMK Techno Horizon",
  description: "Продукты которые уже работают. PhysTech, Workflow, Extra Space, Oi-Qaragai и Narxoz Business School — изучите интерфейсы и сценарии.",
}

export default function Cases() {
  return <CasesPage />
}
