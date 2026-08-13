import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check, MapPin, Phone, Mail, Clock } from "lucide-react"
import { MaintenanceScheduler } from "@/components/maintenance-scheduler"

export default function CincinnatiServiceArea() {
  const benefits = [
    {
      title: "Automatic Response",
      description:
        "Power outages can happen at any time, often without warning. A backup generator automatically turns on the moment your power goes out.",
    },
    {
      title: "Weather Protection",
      description: "Protect your home and family from extreme weather conditions with reliable backup power.",
    },
    {
      title: "Essential Systems",
      description:
        "Keep your essential appliances running, including refrigerators, HVAC systems, and medical equipment.",
    },
    {
      title: "Stay Connected",
      description: "Maintain your home office and stay connected during power outages.",
    },
    {
      title: "Flood Prevention",
      description: "Prevent basement flooding by keeping sump pumps operational.",
    },
    {
      title: "Property Value",
      description: "Increase your property value with a permanent backup power solution.",
    },
  ]

  const neighborhoods = [
    {
      area: "Central Cincinnati",
      locations: ["Downtown", "Over-the-Rhine", "Mount Adams", "Clifton"],
    },
    {
      area: "East Side",
      locations: ["Hyde Park", "Mount Lookout", "Oakley", "Columbia-Tusculum"],
    },
    {
      area: "North Suburbs",
      locations: ["Blue Ash", "Montgomery", "Kenwood", "Madeira"],
    },
    {
      area: "West Side",
      locations: ["Price Hill", "Westwood", "Delhi", "Green Township"],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3221a3_7fe87d720d9c477784f8dd6b4eeae791~mv2-zLJYSXQ3ZwE9UnZOgwBJhSsgqJf3vA.jpeg"
            alt="Historic Cincinnati Home"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Cincinnati's Trusted
              <span className="block text-orange-500">Generator Experts</span>
            </h1>
            <p className="mb-8 text-xl text-gray-200">
              Protecting Cincinnati homes and businesses with reliable backup power solutions. Local expertise,
              professional installation, and 24/7 support.
            </p>
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-600">
                Get a Free Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-gray-900"
              >
                View Service Areas
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-3xl font-bold">
              The Best Backup Generator Solutions In <span className="text-orange-500">Cincinnati</span>
            </h2>
            <p className="mb-6 text-lg text-gray-600">
              At Generator Advantage, we understand the importance of having a reliable power source for your home or
              business. We proudly service Cincinnati and we specialize in providing quality backup generators to make
              sure that you're never left in the dark.
            </p>
            <p className="mb-8 text-lg text-gray-600">
              Our team of electricians are dedicated to helping you find the perfect generator to meet your needs,
              offering personalized service from selection to installation. With our generators, you can rest easy
              knowing that your power supply is secure, no matter the weather or unexpected power outages.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold">Why Choose Backup Power</h2>
              <p className="mb-8 text-gray-600">
                Here are a few reasons to consider installing a backup generator for your Cincinnati property:
              </p>
              <div className="grid gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="rounded-full bg-orange-100 p-2">
                      <Check className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cincinnati%20generac%20generator-CNIqEokR79TnzurzIkrf7l0ruBpZ3M.jpeg"
                alt="Professional Generac Installation in Cincinnati"
                width={800}
                height={600}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="mb-2 text-lg font-semibold">Professional Installation</h3>
                <p className="text-sm">
                  Expert installation by certified technicians, including all permits and inspections
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Areas We Serve in Cincinnati</h2>
              <p className="text-gray-600">
                We provide generator installation and service throughout Greater Cincinnati, including:
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {neighborhoods.map((region) => (
                <div key={region.area} className="rounded-lg border bg-gray-50 p-6">
                  <h3 className="mb-4 text-xl font-semibold">{region.area}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {region.locations.map((location) => (
                      <div key={location} className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-orange-500" />
                        <span className="text-gray-600">{location}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Schedule Your Generator Maintenance</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Keep your generator running perfectly with our professional maintenance services. Schedule your service
              appointment today.
            </p>
          </div>
          <MaintenanceScheduler />
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-900 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mb-8">
              Contact us today to schedule a free consultation and learn more about how we can help protect your
              Cincinnati home or business with a reliable backup power solution.
            </p>
            <div className="mb-8 grid gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center">
                <Phone className="mb-2 h-8 w-8 text-orange-500" />
                <h3 className="mb-1 font-semibold">Call Us</h3>
                <a href="tel:513-692-7048" className="hover:text-orange-500">
                  513-692-7048
                </a>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="mb-2 h-8 w-8 text-orange-500" />
                <h3 className="mb-1 font-semibold">Email Us</h3>
                <a href="mailto:info@generatoradvantage.com" className="hover:text-orange-500">
                  info@generatoradvantage.com
                </a>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="mb-2 h-8 w-8 text-orange-500" />
                <h3 className="mb-1 font-semibold">Business Hours</h3>
                <p>Mon-Fri: 8AM-5PM</p>
              </div>
            </div>
            <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-600">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
