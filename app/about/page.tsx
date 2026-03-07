import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Award, Users, Target, Heart, CheckCircle2 } from "lucide-react"

export const metadata = {
  title: "About Us | Luxury Detailing Services",
  description: "Learn about our premium detailing services and commitment to excellence.",
}

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We pursue perfection in every detail, ensuring exceptional results that exceed expectations.",
    },
    {
      icon: Users,
      title: "Client Focus",
      description: "Your satisfaction drives everything we do, from initial consultation to final delivery.",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Meticulous attention to detail in every aspect of our service delivery.",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "We love what we do, and it shows in the quality and care of our work.",
    },
  ]

  const milestones = [
    { year: "2018", event: "Company Founded", description: "Started with a vision to transform the detailing industry" },
    { year: "2019", event: "Expanded Services", description: "Added commercial and automotive detailing to our portfolio" },
    { year: "2021", event: "500+ Clients", description: "Reached a milestone of serving over 500 satisfied customers" },
    { year: "2023", event: "Team Growth", description: "Expanded our team of dedicated professionals to 15+ members" },
  ]

  const achievements = [
    "5+ years of professional experience",
    "500+ satisfied residential and commercial clients",
    "100% customer satisfaction rating",
    "Certified detailing professionals",
    "Eco-friendly cleaning products",
    "Fully insured and bonded",
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-background via-background to-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-6">
                About <span className="text-accent">Luxury Detailing</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transforming spaces and vehicles with precision, care, and unwavering commitment to excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    Luxury Detailing was founded with a simple but powerful belief: that every space and vehicle deserves exceptional care and attention. What started as a small operation has grown into a trusted name in premium detailing services.
                  </p>
                  <p>
                    Our team of skilled professionals combines cutting-edge techniques with time-tested methods to deliver results that consistently exceed expectations. We believe that true luxury lies in the details, and we&apos;re committed to bringing that philosophy to every project we undertake.
                  </p>
                  <p>
                    From residential spaces to commercial environments and automotive care, we approach each task with the same dedication to quality, precision, and customer satisfaction that has defined us from day one.
                  </p>
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                <Image
                  src="/images/about-team.jpg"
                  alt="Luxury Detailing Team"
                  fill
                  className="object-cover"
                  quality={85}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we do and every service we provide.
              </p>
            </div>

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
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-muted-foreground">
                Key milestones in our commitment to excellence and growth.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-24 text-right">
                      <div className="font-serif text-2xl font-bold text-accent">
                        {milestone.year}
                      </div>
                    </div>
                    <div className="flex-shrink-0 pt-2">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="font-semibold text-foreground text-lg mb-1">
                        {milestone.event}
                      </h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                  Why Choose Us
                </h2>
                <p className="text-lg text-muted-foreground">
                  Our commitment to excellence is reflected in our achievements.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border"
                  >
                    <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
