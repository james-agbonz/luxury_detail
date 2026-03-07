import Image from "next/image"
import { Home, Building2, Car, Settings } from "lucide-react"

export function WhatWeDo() {
  const features = [
    {
      icon: Home,
      title: "Home Cleaning",
      description: "Transform your living space with our meticulous home cleaning services.",
      bgImage: "/images/home-cleaning-card-bg.jpg",
    },
    {
      icon: Building2,
      title: "Office Detailing",
      description: "Professional office cleaning that creates inspiring work environments.",
      bgImage: "/images/office-detailing-card-bg.jpg",
    },
    {
      icon: Car,
      title: "Car Detailing",
      description: "Premium automotive detailing that makes your vehicle shine like new.",
      bgImage: "/images/car-detailing-card-bg.jpg",
    },
    {
      icon: Settings,
      title: "Tire Services",
      description: "Expert tire changes and maintenance for optimal vehicle performance.",
      bgImage: "/images/tire-card-bg.jpg",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
            What We Do
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive detailing services tailored to your needs, delivered with
            precision and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all duration-300 overflow-hidden"
            >
              {feature.bgImage && (
                <div className="absolute inset-0 z-0">
                  <Image
                    src={feature.bgImage}
                    alt=""
                    fill
                    className="object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  />
                </div>
              )}
              <div className="relative z-10 mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="relative z-10 font-serif text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="relative z-10 text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
