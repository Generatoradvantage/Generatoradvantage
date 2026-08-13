import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Users, Shield, Award, Clock, PenToolIcon as Tool, Phone } from "lucide-react"

export default function AboutUs() {
  const values = [
    {
      icon: Shield,
      title: "Reliability",
      description: "We stand behind our work with industry-leading warranties and 24/7 emergency support.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Our team goes above and beyond to cater to each customer's specific needs.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Certified Generac technicians delivering professional installation and service.",
    },
    {
      icon: Clock,
      title: "Efficiency",
      description: "Most installations completed in just one day with minimal disruption.",
    },
    {
      icon: Tool,
      title: "Expertise",
      description: "Over 15 years of experience in backup power solutions.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative bg-gray-900 py-24">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/placeholder.svg?height=400&width=1920"
            alt="Background"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-x-0 -bottom-1">
          <svg className="h-8 w-full fill-white" viewBox="0 0 1200 50" preserveAspectRatio="none">
            <path d="M0,50 C200,0 800,0 1200,50 L1200,50 L0,50 Z" />
          </svg>
        </div>
        <div className="container relative mx-auto px-4">
          <h1 className="text-center text-4xl font-bold text-white md:text-5xl lg:text-6xl">About Us</h1>
        </div>
      </section>

      {/* Family Owned Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-3xl font-bold">
                <span className="text-orange-500">Family</span> Owned & Operated
              </h2>
              <p className="mb-6 text-gray-600">
                Family owned and operated business with strong beliefs of efficient, and reliability. Generator
                Advantage is a reputable and well-known turnkey Generac Generator dealer offering both residential and
                commercial services.
              </p>
              <p className="mb-8 text-gray-600">
                Our team goes above and beyond to cater to each customer's specific needs. We want our customers to be
                satisfied with our work and customer service, which is why we provide open communication throughout
                every step of the way.
              </p>
              <div className="flex space-x-4">
                <Button className="bg-orange-500 text-white hover:bg-orange-600">
                  <Phone className="mr-2 h-4 w-4" /> Contact Us
                </Button>
                <Button
                  variant="outline"
                  className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hoffman-Generator.jpg-oKE0E8X9nG8cXA2gUaaoyOMNYVmDkv.jpeg"
                alt="Generac backup generator installed outside a home"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Our Core Values</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              At Generator Advantage, we're committed to providing the highest quality service and support to our
              customers. These values guide everything we do.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 rounded-full bg-orange-100 p-3">
                  <value.icon className="h-6 w-6 text-orange-500" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Why Choose Generator Advantage?</h2>
              <p className="text-gray-600">
                We're not just another generator company. We're your neighbors, committed to providing reliable power
                solutions with exceptional service.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-6">
                <h3 className="mb-4 text-xl font-bold">Our Expertise</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 p-1">
                      <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    15+ Years of Experience
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 p-1">
                      <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    Factory-Trained Technicians
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 p-1">
                      <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    Authorized Generac Dealer
                  </li>
                </ul>
              </div>
              <div className="rounded-lg bg-gray-50 p-6">
                <h3 className="mb-4 text-xl font-bold">Our Commitment</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 p-1">
                      <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    24/7 Emergency Service
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 p-1">
                      <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    Comprehensive Warranties
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 p-1">
                      <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    Satisfaction Guaranteed
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">
              Reliability, Expertise, and Commitment to Your Safety and Comfort
            </h2>
            <p className="mb-8">
              Ready to experience the Generator Advantage difference? Contact us today to learn more about our services
              and how we can help protect your home or business.
            </p>
            <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-600">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
