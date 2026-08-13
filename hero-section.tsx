import Image from "next/image"
import { buttonVariants } from "@/components/ui/button"
import { Shield, Zap, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[700px] items-center justify-center overflow-hidden bg-gray-900">
      {/* Image Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hoffman-Generator.jpg-oKE0E8X9nG8cXA2gUaaoyOMNYVmDkv.jpeg"
          alt="Generac backup generator installed outside a home"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-16 text-center">
        <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
          <span className="block">"Old school customer service</span>
          <span className="block">for new school solutions"</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-300">
          Protect your home and family with a reliable Generac backup generator. Never worry about power outages again
          with our professional installation and service.
        </p>

        <div className="mx-auto mb-10 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-lg bg-gray-800/50 p-4 backdrop-blur-sm">
            <Shield className="mb-2 h-8 w-8 text-orange-500" />
            <h3 className="text-lg font-semibold text-white">10-Year Warranty</h3>
            <p className="text-sm text-gray-300">Industry-leading protection</p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-gray-800/50 p-4 backdrop-blur-sm">
            <Clock className="mb-2 h-8 w-8 text-orange-500" />
            <h3 className="text-lg font-semibold text-white">One-Day Installation</h3>
            <p className="text-sm text-gray-300">Quick, professional setup</p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-gray-800/50 p-4 backdrop-blur-sm">
            <Zap className="mb-2 h-8 w-8 text-orange-500" />
            <h3 className="text-lg font-semibold text-white">24/7 Emergency Service</h3>
            <p className="text-sm text-gray-300">Always there when you need us</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
          <a
            href="mailto:info@generatoradvantage.com"
            className={cn(buttonVariants({ size: "lg" }), "bg-orange-500 text-white hover:bg-orange-600")}
          >
            Get a Free Quote
          </a>
          <a
            href="mailto:info@generatoradvantage.com"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-white text-white bg-transparent hover:bg-white hover:text-gray-900",
            )}
          >
            Email To Schedule
          </a>
        </div>
      </div>
    </section>
  )
}
