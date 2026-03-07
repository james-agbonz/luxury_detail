import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Services: [
      { name: "Home Cleaning", href: "/#services" },
      { name: "Office Detailing", href: "/#services" },
      { name: "Car Detailing", href: "/#services" },
      { name: "Tire Services", href: "/#services" },
    ],
    Company: [
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
    ],
  }

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
  ]

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Image src="/images/logo.png" alt="Luxury Detailing" width={80} height={24} className="object-contain" />
            </Link>
            <p className="text-muted-foreground mb-4 max-w-sm">
              Premium home, office, and automotive detailing services that bring luxury
              and precision to every corner of your life.
            </p>
            <div className="flex items-center gap-4 mb-4">
              <a href="tel:+15145899123" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent">
                <Phone className="h-4 w-4" />
                514 589-9123
              </a>
              <a href="mailto:luxurydetail@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent">
                <Mail className="h-4 w-4" />
                luxurydetail@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-muted hover:bg-accent/10 flex items-center justify-center text-muted-foreground hover:text-accent transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-foreground mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-accent transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Luxury Detailing. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted with precision and care
          </p>
        </div>
      </div>
    </footer>
  )
}
