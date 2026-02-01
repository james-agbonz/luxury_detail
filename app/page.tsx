import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WhatWeDo } from "@/components/what-we-do"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Partnerships } from "@/components/partnerships"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhatWeDo />
        <Services />
        <About />
        <Partnerships />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
