import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="bg-orange-500 py-16 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-6 text-3xl font-bold">Ready to Secure Your Power Supply?</h2>
        <p className="mx-auto mb-8 max-w-2xl">
          Get in touch with our team today for a free consultation and quote. We'll help you find the perfect generator
          solution for your needs.
        </p>
        <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
          <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100">
            Schedule a Consultation
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white bg-transparent hover:bg-white hover:text-orange-500"
          >
            Call Us: 513-692-7200
          </Button>
        </div>
      </div>
    </section>
  )
}
