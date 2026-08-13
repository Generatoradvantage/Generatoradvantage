import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 py-12 text-gray-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center">
              <div className="relative h-16 w-48">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BIG_LOGO-removebg-preview-HF8Bjt5SseqnO1LCdUaHwqbRCoYwb6.png"
                  alt="Generator Advantage Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="mb-4">
              Powering Your Future with reliable backup generator solutions for homes and businesses throughout
              Cincinnati, Columbus, and surrounding areas in Ohio.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="transition-colors hover:text-orange-500">
                <Facebook className="h-6 w-6" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="transition-colors hover:text-orange-500">
                <Twitter className="h-6 w-6" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="transition-colors hover:text-orange-500">
                <Instagram className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/residential-generators", label: "Residential" },
                { href: "/service-area", label: "Service Area" },
                { href: "/about-us", label: "About Us" },
                { href: "/service-area", label: "Service Area" },
                { href: "/about-us", label: "About Us" },
                { href: "/contact-us", label: "Contact Us" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-orange-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2">
              {[
                { href: "/services/generator-installation", label: "Generator Installation" },
                { href: "/services/maintenance", label: "Maintenance & Repair" },
                { href: "/services/financing", label: "Financing Options" },
                { href: "/services/warranty", label: "Warranty Information" },
                { href: "/services/faq", label: "FAQ" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-orange-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <MapPin className="mr-2 h-5 w-5 text-orange-500" />
                <span>Cincinnati & Columbus, Ohio</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-orange-500" />
                <a href="tel:513-692-7048" className="transition-colors hover:text-orange-500">
                  513-692-7048
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-orange-500" />
                <a href="mailto:info@generatoradvantage.com" className="transition-colors hover:text-orange-500">
                  info@generatoradvantage.com
                </a>
              </li>
              <li className="mt-4">
                <h4 className="mb-2 font-medium text-white">Business Hours:</h4>
                <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                <p>Saturday: By appointment</p>
                <p>Sunday: Closed</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Generator Advantage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
