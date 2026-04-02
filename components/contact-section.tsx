"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"
import { Mail, MapPin, Phone, Upload, CheckCircle } from "lucide-react"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }
  
  return (
    <section id="contact" className="border-t border-border bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Info */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Get in Touch</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Start Your Project Today
            </h2>
            <p className="mt-4 text-muted-foreground">
              Ready to bring your ideas to life? Fill out the form or reach out directly. 
              Our team typically responds within 2 hours during business hours.
            </p>
            
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">quotes@arflabs.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">(555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">
                    1234 Industrial Blvd, Suite 100<br />
                    San Diego, CA 92101
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 rounded-lg border border-border bg-card/50 p-6">
              <h3 className="font-medium">Accepted File Formats</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                STL, STEP, IGES, OBJ, 3MF, and most common CAD formats. 
                Maximum file size: 100MB. For larger files, contact us directly.
              </p>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Request Submitted!</h3>
                <p className="mt-2 text-muted-foreground">
                  We&apos;ll review your project and get back to you within 2 hours.
                </p>
                <Button 
                  className="mt-6" 
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-lg font-semibold">Request a Quote</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell us about your project and we&apos;ll provide a detailed estimate.
                </p>
                
                <FieldGroup className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="name">Full Name</FieldLabel>
                      <Input id="name" placeholder="John Smith" required />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="company">Company</FieldLabel>
                      <Input id="company" placeholder="Acme Corp" />
                    </Field>
                  </div>
                  
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </Field>
                  
                  <Field>
                    <FieldLabel htmlFor="service">Service Needed</FieldLabel>
                    <Select>
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3d-printing">3D Printing</SelectItem>
                        <SelectItem value="prototyping">Rapid Prototyping</SelectItem>
                        <SelectItem value="fabrication">Custom Fabrication</SelectItem>
                        <SelectItem value="production">Small-Batch Production</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  
                  <Field>
                    <FieldLabel htmlFor="details">Project Details</FieldLabel>
                    <Textarea 
                      id="details" 
                      placeholder="Describe your project, including quantities, materials, and timeline requirements..."
                      rows={4}
                      required
                    />
                  </Field>
                  
                  <div className="rounded-lg border border-dashed border-border bg-secondary/30 p-6 text-center">
                    <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                    <p className="mt-2 text-sm font-medium">Drag and drop your files here</p>
                    <p className="text-xs text-muted-foreground">or click to browse (STL, STEP, OBJ)</p>
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full">
                    Submit Quote Request
                  </Button>
                </FieldGroup>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
