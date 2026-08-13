import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check, MapPin, Phone, Mail, Clock } from "lucide-react"
import { MaintenanceScheduler } from "@/components/maintenance-scheduler"

export default function ColumbusServiceArea() {
  const benefits = [
    {
      title: "Local Expertise",
      description: "Our team knows Columbus's unique power challenges and provides tailored solutions.",
    },
    {
      title: "Weather Protection",
      description: "Stay powered through Ohio's severe storms and winter weather conditions.",
    },
    {
      title: "Urban & Suburban Coverage",
      description: "Specialized experience with both urban properties and larger suburban homes.",
    },
    {
      title: "Complete Service",
      description: "From installation to maintenance, we handle everything for Columbus residents.",
    },
    {
      title: "Emergency Response",
      description: "24/7 emergency service available for all Columbus and surrounding areas.",
    },
    {
      title: "Property Value",
      description: "Enhance your Columbus property value with a permanent backup power solution.",
    },
  ]

  const servicedAreas = [
    "Dublin",
    "Westerville",
    "Hilliard",
    "Gahanna",
    "New Albany",
    "Grove City",
    "Pickerington",
    "Delaware",
    "Reynoldsburg",
    "Upper Arlington",
    "Worthington",
    "Bexley",
  ]

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hoffman-Generator.jpg-oKE0E8X9nG8cXA2gUaaoyOMNYVmDkv.jpeg"
            alt="Generac backup generator installed outside a home"
            fill
            className="object-cover opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Columbus's Premier
              <span className="block text-orange-500">Generator Service</span>
            </h1>
            <p className="mb-8 text-xl text-gray-200">
              Providing reliable backup power solutions to Columbus and surrounding Franklin County communities. Expert
              installation and service you can trust.
            </p>
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-600">
                Schedule a Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-gray-900"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the page content remains unchanged */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-3xl font-bold">
              Trusted Generator Solutions in <span className="text-orange-500">Columbus, Ohio</span>
            </h2>
            <p className="mb-6 text-lg text-gray-600">
              As Columbus's leading generator service provider, we understand the unique power needs of our urban and
              suburban communities. Our team of certified technicians brings decades of experience in providing reliable
              backup power solutions to homes and businesses throughout Franklin County and beyond.
            </p>
            <p className="mb-8 text-lg text-gray-600">
              Whether you're protecting your home from power outages or ensuring your business stays operational, we
              offer customized generator solutions backed by exceptional service and support.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cincinnati%20generac%20generator-CNIqEokR79TnzurzIkrf7l0ruBpZ3M.jpeg"
                alt="Professional Generac Installation in Columbus"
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
            <div>
              <h2 className="mb-6 text-3xl font-bold">Why Choose Us in Columbus</h2>
              <p className="mb-8 text-gray-600">Here's why Columbus residents trust us for their backup power needs:</p>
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
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Our Columbus Service Area</h2>
              <p className="text-gray-600">We proudly serve Columbus and the following surrounding communities:</p>
            </div>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {servicedAreas.map((area) => (
                <div key={area} className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-orange-500" />
                  <span className="text-gray-600">{area}</span>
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
            <h2 className="mb-6 text-3xl font-bold">Contact Our Columbus Team</h2>
            <p className="mb-8">
              Ready to protect your home or business with reliable backup power? Contact us today for a free
              consultation.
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
