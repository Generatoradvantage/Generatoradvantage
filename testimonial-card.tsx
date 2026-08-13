import { Star } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  location: string
  rating: number
}

export function TestimonialCard({ quote, author, location, rating }: TestimonialCardProps) {
  return (
    <div className="rounded-lg bg-gray-800 p-6 shadow-lg">
      <div className="mb-4 flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${i < rating ? "fill-orange-500 text-orange-500" : "fill-gray-700 text-gray-700"}`}
          />
        ))}
      </div>
      <p className="mb-4 text-gray-300">"{quote}"</p>
      <div>
        <p className="font-semibold text-white">{author}</p>
        <p className="text-sm text-gray-400">{location}</p>
      </div>
    </div>
  )
}
