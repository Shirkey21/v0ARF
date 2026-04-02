import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "ARF Labs delivered our marine hardware prototypes in 36 hours. The quality exceeded our expectations and saved us weeks in our development timeline.",
    author: "Marcus Chen",
    role: "Engineering Director",
    company: "Pacific Marine Systems",
  },
  {
    quote: "Their attention to detail on our automotive components was exceptional. The parts fit perfectly the first time, which is rare in this industry.",
    author: "Sarah Williams",
    role: "R&D Manager",
    company: "Apex Performance Parts",
  },
  {
    quote: "We've worked with many fabrication shops, but ARF Labs consistently delivers the tightest tolerances and best surface finishes we've seen.",
    author: "David Rodriguez",
    role: "Production Lead",
    company: "Industrial Dynamics Corp",
  },
]

const clientLogos = [
  "Pacific Marine",
  "Apex Auto",
  "TechStart Inc",
  "Industrial Dynamics",
  "Precision Works",
  "Nova Engineering",
]

export function TestimonialsSection() {
  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Client Logos */}
        <div className="mb-16">
          <p className="text-center text-sm text-muted-foreground">
            Trusted by leading companies across industries
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {clientLogos.map((logo) => (
              <span 
                key={logo}
                className="text-lg font-medium text-muted-foreground/50 transition-colors hover:text-muted-foreground"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
        
        {/* Testimonials */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.author}
              className="rounded-lg border border-border bg-card/50 p-6"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-foreground">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <div className="mt-6">
                <p className="font-medium">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
