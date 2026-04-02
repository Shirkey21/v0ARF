import { FileUp, Pencil, Cog, Package } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: FileUp,
    title: "Upload",
    description: "Submit your CAD files (STL, STEP, OBJ) through our secure portal. We accept most common 3D file formats.",
  },
  {
    number: "02",
    icon: Pencil,
    title: "Design Review",
    description: "Our engineers analyze your design for manufacturability and provide recommendations for optimal results.",
  },
  {
    number: "03",
    icon: Cog,
    title: "Production",
    description: "Your parts are manufactured using the most suitable technology, with real-time progress updates.",
  },
  {
    number: "04",
    icon: Package,
    title: "Delivery",
    description: "Quality-inspected parts are securely packaged and shipped directly to your facility.",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="border-t border-border bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Our Process</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            From Design to Delivery
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A streamlined workflow designed to get your parts manufactured quickly 
            without compromising on quality or precision.
          </p>
        </div>
        
        <div className="relative mt-16">
          {/* Connection Line - Desktop */}
          <div className="absolute left-0 right-0 top-16 hidden h-px bg-border lg:block" />
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                {/* Vertical connector - Mobile */}
                {index < steps.length - 1 && (
                  <div className="absolute left-6 top-12 h-full w-px bg-border sm:hidden" />
                )}
                
                <div className="relative flex flex-col items-center text-center lg:items-center">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-background text-primary">
                    <step.icon className="h-5 w-5" />
                  </div>
                  
                  <span className="mt-4 text-xs font-medium text-primary">{step.number}</span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-16 rounded-lg border border-border bg-card/50 p-8 text-center">
          <p className="text-lg font-medium">Ready to start your project?</p>
          <p className="mt-2 text-muted-foreground">
            Upload your files now and get an instant quote within minutes.
          </p>
        </div>
      </div>
    </section>
  )
}
