import Image from "next/image"
import { MapPin, Phone, Mail, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function ContactUs() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section with Image Background */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9477-aLElJZGUUiF6Io3f2QgCTobbRR3qbP.jpeg"
            alt="Generac 22kW generator installed next to a brick wall"
            fill
            className="object-cover opacity-90"
            priority
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">Contact Us</h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-200">
            Get in touch with our team of generator experts. We're here to help protect your home with reliable backup
            power solutions.
          </p>
        </div>

        {/* Wave divider */}
        <div className="absolute inset-x-0 -bottom-1">
          <svg className="h-8 w-full fill-white" viewBox="0 0 1200 50" preserveAspectRatio="none">
            <path d="M0,50 C200,0 800,0 1200,50 L1200,50 L0,50 Z" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              <span className="text-orange-500">Generator Advantage</span> Is Here To Help
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Generator Advantage - your trusted partner 365 days a year. Our team offers turnkey solutions for all your
              generator needs to ensure the safety and comfort of your family during power outages.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="rounded-lg bg-gray-50 p-6">
                <h3 className="mb-4 text-xl font-bold">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Phone className="mt-1 h-5 w-5 text-orange-500" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <a href="tel:513-692-7048" className="text-gray-600 hover:text-orange-500">
                        513-692-7048
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="mt-1 h-5 w-5 text-orange-500" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a href="mailto:info@generatoradvantage.com" className="text-gray-600 hover:text-orange-500">
                        info@generatoradvantage.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="mt-1 h-5 w-5 text-orange-500" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-gray-600">Cincinnati, Ohio</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="mt-1 h-5 w-5 text-orange-500" />
                    <div>
                      <p className="font-medium">Business Hours</p>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                      <p className="text-gray-600">Saturday: By appointment</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-orange-50 p-6">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-6 w-6 text-orange-500" />
                  <h3 className="text-lg font-bold">24/7 Emergency Service</h3>
                </div>
                <p className="mt-2 text-gray-600">
                  For emergency generator service outside of regular business hours, please call our emergency line.
                </p>
                <Button className="mt-4 bg-orange-500 text-white hover:bg-orange-600">
                  <Phone className="mr-2 h-4 w-4" /> Call Emergency Service
                </Button>
              </div>

              <div className="relative h-[300px] overflow-hidden rounded-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cincinnati%20generac%20generator-CNIqEokR79TnzurzIkrf7l0ruBpZ3M.jpeg"
                  alt="Professional Generac Installation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-lg border bg-white p-6 shadow-lg">
              <h3 className="mb-6 text-xl font-bold">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" required />
                </div>
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input id="phone" type="tel" required />
                </div>
                <div>
                  <Label htmlFor="service">Service Needed</Label>
                  <select
                    id="service"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="">Select a service...</option>
                    <option value="installation">New Installation</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="repair">Repair</option>
                    <option value="quote">Request Quote</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="How can we help you?" className="min-h-[100px]" />
                </div>
                <Button type="submit" className="w-full bg-orange-500 text-white hover:bg-orange-600">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-lg border bg-white p-6 shadow-lg">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-gray-100">
              {/* Replace with actual map implementation */}
              <div className="flex h-full items-center justify-center">
                <p className="text-gray-500">Map will be displayed here</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
