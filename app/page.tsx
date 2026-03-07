import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WhatWeDo } from "@/components/what-we-do"
import { Services } from "@/components/services"
import { Partnerships } from "@/components/partnerships"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhatWeDo />
        <Services />
        <Partnerships />
      </main>
      <Footer />
    </>
  )
}
