import { Award, Users, Target, Heart } from "lucide-react"

export function About() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We pursue perfection in every detail, ensuring exceptional results.",
    },
    {
      icon: Users,
      title: "Client Focus",
      description: "Your satisfaction drives everything we do, from start to finish.",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Meticulous attention to detail in every aspect of our service.",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "We love what we do, and it shows in the quality of our work.",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Content */}
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6">
              About Luxury Detailing
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Founded on the principle that every space deserves exceptional care,
                Luxury Detailing has been transforming homes, offices, and vehicles
                across the region for over 5 years.
              </p>
              <p>
                Our team of skilled professionals combines cutting-edge techniques with
                time-tested methods to deliver results that exceed expectations. We
                believe that true luxury lies in the details, and we&apos;re committed to
                bringing that philosophy to every project we undertake.
              </p>
              <p>
                From residential spaces to commercial environments and automotive care,
                we approach each task with the same dedication to quality, precision, and
                customer satisfaction.
              </p>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5" />
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
              About Image
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 text-accent mb-4">
                <value.icon className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
