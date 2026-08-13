import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ServiceArea() {
  const serviceAreas = [
    {
      name: "Cincinnati",
      description: "Serving Cincinnati and surrounding neighborhoods",
      image: "/placeholder.svg?height=300&width=400",
      link: "/service-area/cincinnati",
    },
    {
      name: "Columbus",
      description: "Covering Columbus and the greater metro area",
      image: "/placeholder.svg?height=300&width=400",
      link: "/service-area/columbus",
    },
  ]

  const cincinnatiSuburbs = [
    {
      area: "North Suburbs",
      locations: ["West Chester", "Mason", "Fairfield", "Hamilton"],
    },
    {
      area: "East Suburbs",
      locations: ["Anderson", "Milford", "Loveland", "Batavia"],
    },
    {
      area: "South Suburbs",
      locations: ["Fort Thomas", "Newport", "Florence", "Erlanger"],
    },
    {
      area: "West Suburbs",
      locations: ["Delhi", "Green Township", "Colerain", "Harrison"],
    },
  ]

  const columbusSuburbs = [
    {
      area: "North Suburbs",
      locations: ["Dublin", "Westerville", "Delaware", "Marysville"],
    },
    {
      area: "East Suburbs",
      locations: ["Gahanna", "New Albany", "Reynoldsburg", "Pataskala"],
    },
    {
      area: "South Suburbs",
      locations: ["Grove City", "Obetz", "Pickerington", "Washington Courthouse"],
    },
    {
      area: "West Suburbs",
      locations: ["Hilliard", "Plain City", "London", "Galloway"],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">Our Service Areas</h1>
            <p className="mb-8 text-lg text-gray-600">
              Generator Advantage proudly serves the Greater Cincinnati and Columbus areas, providing reliable backup
              power solutions to homes and businesses throughout Ohio.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {serviceAreas.map((area, index) => (
              <Link
                key={index}
                href={area.link}
                className="group overflow-hidden rounded-lg border bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48">
                  <Image
                    src={area.image || "/placeholder.svg"}
                    alt={`${area.name} Area`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center">
                    <MapPin className="mr-2 h-5 w-5 text-orange-500" />
                    <h3 className="text-xl font-bold">{area.name}</h3>
                  </div>
                  <p className="text-gray-600">{area.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Cincinnati Service Areas</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {cincinnatiSuburbs.map((region, index) => (
                <div key={index} className="rounded-lg border bg-white p-4 shadow">
                  <h3 className="mb-3 text-lg font-semibold">{region.area}</h3>
                  <ul className="space-y-2">
                    {region.locations.map((location, idx) => (
                      <li key={idx} className="flex items-center">
                        <MapPin className="mr-2 h-4 w-4 text-orange-500" />
                        <span>{location}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Columbus Service Areas</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {columbusSuburbs.map((region, index) => (
                <div key={index} className="rounded-lg border bg-white p-4 shadow">
                  <h3 className="mb-3 text-lg font-semibold">{region.area}</h3>
                  <ul className="space-y-2">
                    {region.locations.map((location, idx) => (
                      <li key={idx} className="flex items-center">
                        <MapPin className="mr-2 h-4 w-4 text-orange-500" />
                        <span>{location}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">Not Sure If We Serve Your Area?</h2>
            <p className="mb-8 text-gray-600">
              Contact us today to learn more about our service areas and how we can help protect your home or business
              with a reliable backup power solution.
            </p>
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
