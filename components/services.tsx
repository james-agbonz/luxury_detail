import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function Services() {
  const services = [
    {
      title: "Residential Cleaning",
      description: "Complete home cleaning solutions for a spotless living environment",
      features: [
        "Deep cleaning of all rooms",
        "Kitchen and bathroom sanitization",
        "Floor cleaning and polishing",
        "Window and glass cleaning",
        "Dusting and surface care",
      ],
      image: "/images/home-cleaning.jpg",
    },
    {
      title: "Commercial Detailing",
      description: "Professional office and workspace cleaning for productive environments",
      features: [
        "Daily or weekly office cleaning",
        "Conference room preparation",
        "Break room maintenance",
        "Restroom sanitization",
        "Carpet and upholstery care",
      ],
      image: "/images/office-cleaning.jpg",
    },
    {
      title: "Automotive Excellence",
      description: "Premium car detailing services that restore and protect your vehicle",
      features: [
        "Exterior wash and wax",
        "Interior deep cleaning",
        "Paint correction and protection",
        "Leather conditioning",
        "Engine bay cleaning",
      ],
      image: "/images/car-detailing.jpg",
    },
    {
      title: "Tire Services",
      description: "Expert tire changes and maintenance for safe, smooth driving",
      features: [
        "Seasonal tire changes",
        "Tire rotation and balancing",
        "Pressure monitoring",
        "Wheel alignment",
        "Tire storage solutions",
      ],
      image: "/images/tire-service.jpg",
    },
  ]

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover our comprehensive range of premium detailing services, each crafted
            to deliver exceptional results.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative aspect-[4/3] rounded-lg overflow-hidden bg-muted ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5" />
                {/* Placeholder for image */}
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
                  Service Image
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="font-serif text-3xl font-bold text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-lg">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                        <Check className="h-3 w-3 text-accent" />
                      </div>
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild>
                  <Link href="/contact">Book This Service</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
