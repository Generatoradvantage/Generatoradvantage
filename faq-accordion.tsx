"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

export function FAQAccordion() {
  const faqs: FAQItem[] = [
    {
      question: "How long does it take to install a whole-home generator?",
      answer:
        "Most of our installations are completed in just one day. However, the entire process, including permits and inspections, typically takes 1-2 weeks from the time you place your order.",
    },
    {
      question: "What size generator do I need for my home?",
      answer:
        "The size of generator you need depends on your specific power requirements. Factors include the square footage of your home, whether you have gas or electric appliances, and which systems you want to power during an outage. Our team will perform a load calculation during your free consultation to recommend the right size.",
    },
    {
      question: "How much does a backup generator cost?",
      answer:
        "Generator costs vary based on size, features, and installation requirements. Residential systems typically range from $3,000 to $15,000 installed. We offer financing options to make your purchase more affordable with monthly payments.",
    },
    {
      question: "How often does a generator need maintenance?",
      answer:
        "Generac recommends annual maintenance to ensure your generator is ready when you need it. We offer maintenance plans that include regular service visits, priority emergency service, and discounts on parts and labor.",
    },
    {
      question: "What fuel types are available for home generators?",
      answer:
        "Most home standby generators run on natural gas or propane (LP). Natural gas is convenient if you already have service to your home. Propane is a good alternative for homes without natural gas service.",
    },
    {
      question: "How long will my generator run during a power outage?",
      answer:
        "When connected to a natural gas line, your generator can run indefinitely as long as gas service is maintained. Propane generators can run for days or weeks depending on the size of your propane tank and the generator's fuel consumption rate.",
    },
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">Frequently Asked Questions</h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Get answers to common questions about generators, installation, and maintenance.
          </p>
        </div>

        <div className="mx-auto max-w-3xl divide-y rounded-lg border">
          {faqs.map((faq, index) => (
            <div key={index} className="overflow-hidden">
              <button
                className="flex w-full items-center justify-between bg-white p-5 text-left font-medium transition hover:bg-gray-50"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-500 transition-transform ${
                    openIndex === index ? "rotate-180 transform" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="bg-gray-50 p-5 text-gray-600">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
