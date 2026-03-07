import Image from 'next/image'

export default function Clients() {
  const clients = [
    {
      name: 'GY3 Official',
      logo: '/images/partners/gy3.svg',
      alt: 'GY3 Official logo'
    },
    {
      name: 'Ero Dev Tech',
      logo: '/images/partners/erodev.jpg',
      alt: 'Ero Dev Tech logo'
    },
    {
      name: 'Concordia University',
      logo: '/images/partners/concordia.svg',
      alt: 'Concordia University logo'
    },
    {
      name: 'Four Seasons Montreal',
      logo: '/images/partners/fourseasons.svg',
      alt: 'Four Seasons Montreal logo'
    }
  ]

  return (
    <section id="clients" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Trusted By Leading Organizations
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            We're proud to serve a diverse portfolio of clients who trust us with their vehicles and spaces
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group relative flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative w-full h-24 grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100">
                <Image
                  src={client.logo}
                  alt={client.alt}
                  fill
                  className="object-contain"
                  unoptimized={client.logo.endsWith('.jpg') || client.logo.endsWith('.svg')}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
