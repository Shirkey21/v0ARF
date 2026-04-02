import { Anchor, Car, Factory, Lightbulb } from "lucide-react"

const industries = [
  {
    icon: Anchor,
    name: "Marine",
    description: "Corrosion-resistant parts, custom fittings, and deck hardware for boats and marine equipment.",
    examples: ["Custom fittings", "Replacement parts", "Deck hardware"],
  },
  {
    icon: Car,
    name: "Automotive",
    description: "Performance parts, custom brackets, and interior components for enthusiasts and shops.",
    examples: ["Performance parts", "Custom brackets", "Interior trim"],
  },
  {
    icon: Factory,
    name: "Industrial",
    description: "Machine components, tooling, jigs, and fixtures for manufacturing operations.",
    examples: ["Machine parts", "Custom tooling", "Jigs & fixtures"],
  },
  {
    icon: Lightbulb,
    name: "Product Development",
    description: "Bring your product ideas to life with rapid prototypes for testing and investor presentations.",
    examples: ["Concept models", "Functional prototypes", "MVP development"],
  },
]

export function IndustriesSection() {
  return (
    <section id="industries" className="border-t border-border py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Industries We Serve</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Trusted by Leaders Across Industries
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our precision manufacturing capabilities serve diverse industries that demand 
              quality, reliability, and fast turnaround times. From marine to automotive, 
              we understand the unique requirements of each sector.
            </p>
            
            <div className="mt-8 flex flex-wrap gap-3">
              {["ISO 9001 Certified", "AS9100 Compliant", "ITAR Registered"].map((cert) => (
                <span 
                  key={cert}
                  className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {industries.map((industry) => (
              <div 
                key={industry.name}
                className="group rounded-lg border border-border bg-card/50 p-6 transition-all hover:border-primary/50 hover:bg-card"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <industry.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{industry.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{industry.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {industry.examples.map((example) => (
                    <span 
                      key={example}
                      className="text-xs text-primary"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
