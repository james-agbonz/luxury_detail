"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"

const partners = [
  { name: "GY3", logo: "/images/partners/gy3.svg" },
  { name: "Erodev Technologies", logo: "/images/partners/erodev.jpg" },
  { name: "Four Seasons Montreal", logo: "/images/partners/fourseasons.svg" },
  { name: "Concordia University", logo: "/images/partners/concordia.svg" },
]

function PartnerLogo({ logo, name }: { logo: string; name: string }) {
  return (
    <div className="flex-shrink-0 mx-8 md:mx-12 group">
      <div className="relative h-16 w-32 md:h-20 md:w-40 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        <Image
          src={logo}
          alt={name}
          fill
          className="object-contain"
          unoptimized={logo.endsWith(".jpg") || logo.endsWith(".svg") || logo.endsWith(".png")}
        />
      </div>
    </div>
  )
}

export function Partnerships() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.3 })

  const duplicatedPartners = [...partners, ...partners, ...partners]

  return (
    <section className="py-24 bg-background border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Partners
          </h2>
          <p className="text-muted-foreground">
            We work with industry-leading brands to deliver the highest quality services
            and products.
          </p>
        </div>
      </div>

      <div ref={containerRef} className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        <motion.div
          className="flex"
          animate={{
            x: ["0%", "-25%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {duplicatedPartners.map((partner, index) => (
            <PartnerLogo
              key={`${partner.name}-${index}`}
              logo={partner.logo}
              name={partner.name}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
