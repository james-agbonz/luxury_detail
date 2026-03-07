"use client"

import * as React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    alert("Thank you for your message! We'll get back to you soon.")
    e.currentTarget.reset()
  }

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "514 589-9123",
      href: "tel:+15145899123",
    },
    {
      icon: Mail,
      label: "Email",
      value: "luxurydetail@gmail.com",
      href: "mailto:luxurydetail@gmail.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Montreal, QC, Canada",
      href: null,
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
      href: null,
    },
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
                Get In <span className="text-accent">Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Ready to experience luxury detailing? Contact us today to schedule your service or ask any questions.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-foreground mb-4">
                    Contact Information
                  </h2>
                  <p className="text-muted-foreground mb-6 text-lg">
                    Reach out to us through any of the following channels. We&apos;re here to help and answer any questions you may have.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                        <info.icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground mb-1">
                          {info.label}
                        </div>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-foreground hover:text-accent transition-colors text-lg"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-foreground text-lg">{info.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map */}
                <div className="mt-8 aspect-[16/9] rounded-lg overflow-hidden border border-border">
                  <iframe
                    title="Downtown Montreal Map"
                    src="https://www.google.com/maps/embed?q=45.4982,-73.5871&zoom=16&maptype=roadmap"
                    width="100%"
                    height="100%"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="border-0"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">
                  Send us a message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" name="firstName" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" name="lastName" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Interest *</Label>
                    <select
                      id="service"
                      name="service"
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="home">Home Cleaning</option>
                      <option value="office">Office Detailing</option>
                      <option value="car">Car Detailing</option>
                      <option value="tire">Tire Services</option>
                      <option value="other">Other / Multiple Services</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input id="date" name="date" type="date" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us about your needs, any specific requirements, or questions you may have..."
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    We&apos;ll respond to your inquiry within 24 hours
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-muted-foreground">
                  Quick answers to common questions about our services.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    question: "What areas do you serve?",
                    answer: "We primarily serve Montreal and surrounding areas. Contact us for specific location availability.",
                  },
                  {
                    question: "How do I book a service?",
                    answer: "You can book through our contact form, by phone at 514 589-9123, or email at luxurydetail@gmail.com. We'll confirm your appointment within 24 hours.",
                  },
                  {
                    question: "What payment methods do you accept?",
                    answer: "We accept cash, credit cards, and e-transfer for your convenience.",
                  },
                  {
                    question: "Do you offer same-day service?",
                    answer: "Subject to availability, we can accommodate same-day requests. Contact us to check availability.",
                  },
                  {
                    question: "Are your products eco-friendly?",
                    answer: "Yes, we use environmentally friendly, non-toxic cleaning products that are safe for your family and pets.",
                  },
                ].map((faq, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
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
