import { CheckCircle2 } from "lucide-react"

export function ServiceProcess() {
  const steps = [
    {
      number: 1,
      title: "Free Consultation",
      description: "We'll discuss your power needs and recommend the right generator size for your home or business.",
    },
    {
      number: 2,
      title: "Site Survey",
      description:
        "Our technicians will visit your property to determine the best location for your generator and assess installation requirements.",
    },
    {
      number: 3,
      title: "Custom Proposal",
      description: "You'll receive a detailed proposal with transparent pricing and all available options.",
    },
    {
      number: 4,
      title: "Professional Installation",
      description:
        "Our certified technicians will install your generator in just one day, handling all permits and inspections.",
    },
    {
      number: 5,
      title: "Ongoing Support",
      description:
        "We provide regular maintenance and 24/7 emergency service to keep your generator running perfectly.",
    },
  ]

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">Our Simple 5-Step Process</h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            From consultation to installation, we make getting backup power easy and hassle-free.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line - fixed positioning */}
          <div className="absolute left-1/2 top-8 bottom-8 w-1 -translate-x-1/2 transform bg-gray-200 md:hidden"></div>
          <div className="absolute left-8 right-8 top-1/2 hidden h-1 -translate-y-1/2 transform bg-gray-200 md:block"></div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-gray-600">{step.description}</p>
                {index < steps.length - 1 && (
                  <CheckCircle2 className="absolute -right-4 top-8 hidden h-8 w-8 text-green-500 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
