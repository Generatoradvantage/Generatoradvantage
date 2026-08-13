import Image from "next/image"
import { ChevronRight, Shield, Clock, Award, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { HeroSection } from "@/components/hero-section"
import { FeatureCard } from "@/components/feature-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { ServiceProcess } from "@/components/service-process"
import { FAQAccordion } from "@/components/faq-accordion"
import { GeneratorCalculator } from "@/components/generator-calculator"
import { CTASection } from "@/components/cta-section"
import { PowerAssessment } from "@/components/power-assessment"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroSection />

      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Choose Generator Advantage?</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              We're not just another generator company. We're your neighbors, committed to providing reliable power
              solutions with exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<Shield className="h-10 w-10 text-orange-500" />}
              title="10-Year Warranty"
              description="Enjoy peace of mind with our industry-leading warranty on all Generac generators."
            />
            <FeatureCard
              icon={<Clock className="h-10 w-10 text-orange-500" />}
              title="One-Day Installation"
              description="Our expert team can complete most installations in just one day with minimal disruption."
            />
            <FeatureCard
              icon={<Award className="h-10 w-10 text-orange-500" />}
              title="Certified Technicians"
              description="All our technicians are factory-trained and certified Generac specialists."
            />
            <FeatureCard
              icon={<Zap className="h-10 w-10 text-orange-500" />}
              title="24/7 Emergency Service"
              description="We're always available when you need us most, especially during power outages."
            />
          </div>
        </div>
      </section>

      {/* Moved Power Assessment up */}
      <PowerAssessment />

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold">
                <span className="text-orange-500">Family</span> Owned & Operated
              </h2>
              <p className="mb-6 text-gray-600">
                Proudly serving as your go-to Generac Generator dealer ranging from Residential to commercial
                applications. With over 15 years of experience, we've helped thousands of homeowners and businesses
                secure reliable backup power solutions.
              </p>
              <p className="mb-8 text-gray-600">
                Offering our customers whole house backup power and ease of mind with our one day installation and turn
                key operation! We handle everything from permits to final inspection, making the process seamless for
                you.
              </p>
              <Button
                variant="outline"
                className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
              >
                Learn More <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-lg shadow-lg md:h-[400px]">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4394%20%281%29.jpg-hbYwLh9vjG4nIUQmBrvkKmP0mmAK8R.jpeg"
                alt="Generac Generator with Control Panel"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceProcess />

      {/* Popular Generators Section - temporarily hidden
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Our Popular Generators</h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Find the perfect backup power solution for your home or business with our selection of top-rated Generac
              generators.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <GeneratorCard
              image="/placeholder.svg?height=300&width=300"
              title="Generac Guardian 14kW"
              description="Affordable backup system for essential circuits in smaller homes."
              features={["Wi-Fi Enabled", "Quiet Test Mode", "5-Year Warranty", "Mobile Link™ Monitoring"]}
              price="$3,999"
            />
            <GeneratorCard
              image="/placeholder.svg?height=300&width=300"
              title="Generac Guardian 18kW"
              description="Ideal for the partial home backup system giving you essentials."
              features={["Mobile Link™ Monitoring", "Aluminum Enclosure", "5-Year Warranty", "True Power™ Technology"]}
              price="$4,999"
            />
            <GeneratorCard
              image="/placeholder.svg?height=300&width=300"
              title="Generac Guardian 26kW"
              description="Whole home option allowing for you to run all appliances at the same time."
              features={["Whole-Home Coverage", "Automatic Operation", "5-Year Warranty", "Premium Aluminum Enclosure"]}
              price="$6,999"
            />
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              View All Generators
            </Button>
          </div>
        </div>
      </section>
      */}

      <GeneratorCalculator />

      <section className="bg-gray-900 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">What Our Customers Say</h2>
            <p className="mx-auto max-w-2xl text-gray-300">
              Don't just take our word for it. Here's what our satisfied customers have to say about their Generator
              Advantage experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <TestimonialCard
              quote="The entire process from quote to installation was seamless. The team was professional, knowledgeable, and completed the job in one day as promised."
              author="Michael R."
              location="Cincinnati, OH"
              rating={5}
            />
            <TestimonialCard
              quote="We lost power for 3 days after a storm, but our new Generac kicked on instantly. Best investment we've made for our home in years!"
              author="Jennifer T."
              location="Mason, OH"
              rating={5}
            />
            <TestimonialCard
              quote="The annual maintenance service is excellent. The technicians are always on time and make sure our generator is in perfect working condition."
              author="Robert S."
              location="West Chester, OH"
              rating={5}
            />
          </div>
        </div>
      </section>

      <FAQAccordion />

      <CTASection />
    </div>
  )
}
