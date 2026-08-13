import Image from "next/image"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GeneratorCardProps {
  image: string
  title: string
  description: string
  features: string[]
  price: string
}

export function GeneratorCard({ image, title, description, features, price }: GeneratorCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <div className="absolute right-0 top-0 z-10 rounded-bl-lg bg-orange-500 px-3 py-1 text-sm font-bold text-white">
          Popular
        </div>
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-xl font-bold">{title}</h3>
        <p className="mb-4 text-gray-600">{description}</p>
        <ul className="mb-4 space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <Check className="mr-2 h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <div className="mb-4 flex items-baseline">
            <p className="text-2xl font-bold text-orange-500">{price}</p>
            <span className="ml-2 text-sm text-gray-500">or financing available</span>
          </div>
          <div className="flex space-x-2">
            <Button className="flex-1 bg-orange-500 text-white hover:bg-orange-600">Learn More</Button>
            <Button
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              Compare
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
