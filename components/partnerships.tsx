export function Partnerships() {
  const partners = [
    { name: "Premium Brands", logo: "/images/partner-1.png" },
    { name: "Quality Products", logo: "/images/partner-2.png" },
    { name: "Industry Leaders", logo: "/images/partner-3.png" },
    { name: "Trusted Partners", logo: "/images/partner-4.png" },
  ]

  return (
    <section className="py-24 bg-background border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Partners
          </h2>
          <p className="text-muted-foreground">
            We work with industry-leading brands to deliver the highest quality services
            and products.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 rounded-lg bg-muted/30 border border-border hover:border-accent/50 transition-colors"
            >
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-2 rounded-lg bg-muted flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Logo</span>
                </div>
                <span className="text-sm font-medium text-foreground/80">
                  {partner.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
