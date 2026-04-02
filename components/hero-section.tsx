import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Upload } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient Orb */}
      <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
      
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Now accepting new projects
        </div>
        
        <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Precision Prototyping.{" "}
          <span className="text-primary">Rapid Manufacturing.</span>{" "}
          Real-World Solutions.
        </h1>
        
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          From concept to production-ready parts in days, not weeks. ARF Labs delivers 
          high-quality 3D printing, custom fabrication, and small-batch manufacturing 
          for the industries that demand precision.
        </p>
        
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="gap-2" asChild>
            <Link href="#contact">
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="gap-2" asChild>
            <Link href="#contact">
              <Upload className="h-4 w-4" />
              Upload Your File
            </Link>
          </Button>
        </div>
        
        {/* Stats */}
        <div className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4">
          {[
            { value: "500+", label: "Projects Delivered" },
            { value: "48hr", label: "Avg. Turnaround" },
            { value: "0.1mm", label: "Precision Tolerance" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-primary sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  )
}
