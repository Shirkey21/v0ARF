import { Printer, Layers, Wrench, Boxes, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Printer,
    title: "3D Printing",
    description: "Industrial-grade FDM, SLA, and SLS printing for prototypes and production parts. Multiple materials including ABS, PETG, nylon, and resin.",
    features: ["Multi-material options", "Large format printing", "Post-processing included"],
  },
  {
    icon: Layers,
    title: "Rapid Prototyping",
    description: "Transform your CAD designs into functional prototypes within 24-48 hours. Perfect for design validation and investor presentations.",
    features: ["24-48 hour turnaround", "Design feedback", "Iterative refinement"],
  },
  {
    icon: Wrench,
    title: "Custom Fabrication",
    description: "CNC machining, laser cutting, and precision assembly for complex parts that demand tight tolerances and premium finishes.",
    features: ["CNC machining", "Laser cutting", "Assembly services"],
  },
  {
    icon: Boxes,
    title: "Small-Batch Production",
    description: "Bridge the gap between prototyping and mass manufacturing with runs of 10-1000 units. Quality control at every step.",
    features: ["10-1000 unit runs", "Quality assurance", "Packaging options"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-border bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Our Services</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            End-to-End Manufacturing Solutions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From initial concept to final production, we provide the tools and expertise 
            to bring your ideas to life with precision and speed.
          </p>
        </div>
        
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group relative overflow-hidden border-border bg-card/50 transition-all hover:border-primary/50 hover:bg-card"
            >
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  {service.title}
                  <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
