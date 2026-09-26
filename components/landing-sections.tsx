import type { ComponentType } from "react"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { CoreValue } from "@/components/core-value"
import { ProductCases } from "@/components/product-cases"
import { Services } from "@/components/services"
import { IndustriesSection } from "@/components/industries-section"
import { Process } from "@/components/process"
import { WhyUs } from "@/components/why-us"
import { FAQ } from "@/components/faq"
import { CTA } from "@/components/cta"

export const landingBodySections: ComponentType[] = [
  Hero,
  Marquee,
  CoreValue,
  ProductCases,
  Services,
  IndustriesSection,
  Process,
  WhyUs,
  FAQ,
  CTA,
]
