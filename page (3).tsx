import Image from "next/image"
import { Shield, Zap, PenToolIcon as Tool, Wrench, BarChart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MaintenanceScheduler } from "@/components/maintenance-scheduler"
import { GeneratorCard } from "@/components/generator-card"
import { CTASection } from "@/components/cta-section"

export default function ResidentialGenerators() {
  const benefits = [
    {
      title: "Peace of Mind",
      description: "Never worry about power outages affecting your home and family again.",
      icon: Shield,
    },
    {
      title: "Automatic Power",
      description: "Your generator starts automatically when utility power fails.",
      icon: Zap,
    },
    {
      title: "Professional Installation",
      description: "Expert installation by certified technicians in just one day.",
      icon: Tool,
    },
    {
      title: "Ongoing Support",
      description: "Regular maintenance and 24/7 emergency service available.",
      icon: Wrench,
    },
    {
      title: "Increased Home Value",
      description: "Add value to your property with a permanent backup solution.",
      icon: BarChart,
    },
  ]

  const applications = [
    "Whole House Power",
    "Essential Circuit Backup",
    "Medical Equipment",
    "Home Office",
    "Sump Pumps",
    "HVAC Systems",
    "Kitchen Appliances",
    "Security Systems",
  ]

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c1b522_4c4603b1581143f1b2767c2a4a359eb2~mv2-SpEHKmKOaD7OZ1Y9nXccCgdoE0nLP7.jpeg"
            alt="Home with Generac Generator Installation"
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/60" />
        </div>

        <div className="container relative z-10 mx-auto px-4 py-16 text-white">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Residential Generator Solutions
            </h1>
            <p className="mb-8 text-xl text-gray-300">
              Protect your home and family with a reliable Generac backup power system. From essential circuits to
              whole-house coverage, we have the perfect solution for your needs.
            </p>
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-600">
                Get a Free Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-gray-900"
              >
                View Generator Options
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Choose a Home Generator?</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              A backup generator provides reliable power during outages, protecting your home and family when you need
              it most.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex flex-col items-start rounded-lg border bg-white p-6 shadow-lg transition-all hover:shadow-xl"
              >
                <div className="mb-4 rounded-full bg-orange-100 p-3">
                  <benefit.icon className="h-6 w-6 text-orange-500" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Generac Promise Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c1b522_f559dfb91a1d4c0ea22ca88c029e30d9~mv2-le95uox3If1EQNHmUFbPUzZQyBeiMf.jpeg"
                alt="Generac Generator with Professional Landscaping"
                width={600}
                height={800}
                className="w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-3xl font-bold">The Generac Promise</h2>
              <div className="grid gap-6">
                <div className="flex items-start space-x-4">
                  <div className="rounded-full bg-orange-100 p-3">
                    <Image
                      src="/placeholder.svg?height=24&width=24"
                      alt="USA Made"
                      width={24}
                      height={24}
                      className="h-6 w-6"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">USA Engineered & Built</h3>
                    <p className="text-gray-600">
                      Built in the USA using domestic and foreign parts, ensuring quality and reliability.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="rounded-full bg-orange-100 p-3">
                    <Image
                      src="/placeholder.svg?height=24&width=24"
                      alt="24/7 Support"
                      width={24}
                      height={24}
                      className="h-6 w-6"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">24/7/365 Customer Care</h3>
                    <p className="text-gray-600">
                      Round-the-clock support whenever you need assistance with your generator.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="rounded-full bg-orange-100 p-3">
                    <Image
                      src="/placeholder.svg?height=24&width=24"
                      alt="Warranty"
                      width={24}
                      height={24}
                      className="h-6 w-6"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">10 Year Extended Warranty</h3>
                    <p className="text-gray-600">Industry-leading warranty coverage for lasting peace of mind.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="rounded-full bg-orange-100 p-3">
                    <Image
                      src="/placeholder.svg?height=24&width=24"
                      alt="Mobile Link"
                      width={24}
                      height={24}
                      className="h-6 w-6"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Mobile Link™ Technology</h3>
                    <p className="text-gray-600">
                      Monitor and control your generator from anywhere using your smartphone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold">Power What Matters Most</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {applications.map((app, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="h-5 w-5 text-green-500" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button className="bg-orange-500 hover:bg-orange-600">Schedule a Consultation</Button>
              </div>
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-lg md:h-[400px]">
              <Image src="/placeholder.svg?height=400&width=600" alt="Home Appliances" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Models Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Popular Home Generator Models</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Find the perfect Generac generator to match your home's power needs.
            </p>
            <p className="mx-auto mt-2 max-w-2xl text-gray-600">Financing options available.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <GeneratorCard
              image="/placeholder.svg?height=300&width=300"
              title="Generac Guardian 14kW"
              description="Affordable backup system for essential circuits in smaller homes."
              features={[
                "Essential Circuit Coverage",
                "Wi-Fi Enabled",
                "Quiet Test Mode",
                "Mobile Link™ Remote Monitoring",
                "5-Year Limited Warranty",
              ]}
              price="$3,999"
            />
            <GeneratorCard
              image="/placeholder.svg?height=300&width=300"
              title="Generac Guardian 18kW"
              description="Ideal for the partial home backup system giving you essentials."
              features={[
                "Partial Home Coverage",
                "True Power™ Technology",
                "Evolution™ Controller",
                "Weather-Protected Enclosure",
                "5-Year Limited Warranty",
              ]}
              price="$4,999"
            />
            <GeneratorCard
              image="/placeholder.svg?height=300&width=300"
              title="Generac Guardian 26kW"
              description="Whole home option allowing for you to run all appliances at the same time."
              features={[
                "Whole-Home Coverage",
                "Mobile Link™ Compatible",
                "Aluminum Enclosure",
                "Quiet Test Mode",
                "5-Year Limited Warranty",
              ]}
              price="$6,999"
            />
          </div>

          <div className="mt-12 text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              View All Models
            </Button>
          </div>
        </div>
      </section>

      {/* Maintenance Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Generator Maintenance</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Keep your generator running perfectly with our professional maintenance services.
            </p>
          </div>

          <MaintenanceScheduler />
        </div>
      </section>

      {/* Call to Action */}
      <CTASection />
    </div>
  )
}
