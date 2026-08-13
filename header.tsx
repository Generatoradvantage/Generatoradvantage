"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MapPin, Phone, Mail, Search, ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header() {
  const pathname = usePathname()
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout>()

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Handle mouse events with delay to prevent flickering
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsServiceDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServiceDropdownOpen(false)
    }, 150)
  }

  // Navigation items
  const navigationItems = [
    { href: "/", label: "HOME" },
    { href: "/residential-generators", label: "RESIDENTIAL" },
    {
      href: "/service-area",
      label: "SERVICE AREA",
      dropdown: [
        { href: "/service-area/cincinnati", label: "Cincinnati" },
        { href: "/service-area/columbus", label: "Columbus" },
      ],
    },
    { href: "/about-us", label: "ABOUT US" },
    { href: "/contact-us", label: "CONTACT US" },
  ]

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-md" : "bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80"
      }`}
    >
      {/* Top Bar - Only visible when not scrolled on desktop */}
      <div className={`container mx-auto transition-all duration-300 ${isScrolled ? "hidden" : "block"}`}>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <MapPin className="mr-1 h-4 w-4 text-orange-500" />
              <span>Cincinnati & Columbus, Ohio</span>
            </div>
            <div className="hidden items-center md:flex">
              <Phone className="mr-1 h-4 w-4 text-orange-500" />
              <a href="tel:513-692-7048" className="transition-colors hover:text-orange-500">
                513-692-7048
              </a>
            </div>
            <div className="hidden items-center md:flex">
              <Mail className="mr-1 h-4 w-4 text-orange-500" />
              <a href="mailto:info@generatoradvantage.com" className="transition-colors hover:text-orange-500">
                info@generatoradvantage.com
              </a>
            </div>
          </div>
          <div className="relative hidden w-64 md:block">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
            <Input type="search" placeholder="Search..." className="pl-8" />
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={`container mx-auto transition-all duration-300 ${isScrolled ? "py-2" : "py-4"}`}>
        <div className="flex items-center justify-between px-4">
          <Link href="/" className="flex items-center">
            <div className={`relative transition-all duration-300 ${isScrolled ? "h-12 w-36" : "h-16 w-48"}`}>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BIG_LOGO-removebg-preview-HF8Bjt5SseqnO1LCdUaHwqbRCoYwb6.png"
                alt="Generator Advantage Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="ml-2 rounded-md p-2 text-gray-600 hover:bg-gray-100 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex">
            <div className="flex items-center space-x-1 lg:space-x-6">
              {!isScrolled &&
                navigationItems.map((item) => (
                  <div key={item.href} className="relative">
                    {item.dropdown ? (
                      <div
                        ref={dropdownRef}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="relative"
                      >
                        <Link
                          href={item.href}
                          className={`flex items-center px-2 py-1 text-sm transition-colors ${
                            isActive(item.href) ? "text-orange-500" : "text-gray-600 hover:text-orange-500"
                          }`}
                        >
                          {item.label}
                          <ChevronDown
                            className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                              isServiceDropdownOpen ? "rotate-180" : ""
                            }`}
                          />
                        </Link>
                        <div
                          className={`absolute left-0 mt-1 w-48 rounded-md border bg-white py-1 shadow-lg transition-all duration-200 ${
                            isServiceDropdownOpen
                              ? "visible translate-y-0 opacity-100"
                              : "invisible -translate-y-1 opacity-0"
                          }`}
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        >
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.href}
                              href={dropdownItem.href}
                              className={`block px-4 py-2 text-sm transition-colors ${
                                isActive(dropdownItem.href)
                                  ? "bg-orange-50 text-orange-500"
                                  : "text-gray-600 hover:bg-orange-50 hover:text-orange-500"
                              }`}
                            >
                              {dropdownItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className={`px-2 py-1 text-sm transition-colors ${
                          isActive(item.href) ? "text-orange-500" : "text-gray-600 hover:text-orange-500"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}

              {/* Always visible CTA buttons */}
              <div className="flex items-center space-x-2">
                {isScrolled && (
                  <a
                    href="tel:513-692-7048"
                    className="flex items-center text-sm text-orange-500 hover:text-orange-600"
                  >
                    <Phone className="mr-1 h-4 w-4" />
                    513-692-7048
                  </a>
                )}
                <Button size="sm" className="bg-orange-500 text-white hover:bg-orange-600">
                  Get a Free Quote
                </Button>
              </div>
            </div>
          </nav>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden ${
            isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 overflow-hidden opacity-0"
          } transition-all duration-300`}
        >
          <nav className="space-y-2 p-4">
            {navigationItems.map((item) => (
              <div key={item.href}>
                {item.dropdown ? (
                  <div className="space-y-2">
                    <Link
                      href={item.href}
                      className={`block px-2 py-1 text-sm ${isActive(item.href) ? "text-orange-500" : "text-gray-600"}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                    <div className="ml-4 space-y-2">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.href}
                          href={dropdownItem.href}
                          className={`block px-2 py-1 text-sm ${
                            isActive(dropdownItem.href) ? "text-orange-500" : "text-gray-600"
                          }`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`block px-2 py-1 text-sm ${isActive(item.href) ? "text-orange-500" : "text-gray-600"}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="mt-4 space-y-2">
              <Button className="w-full bg-orange-500 text-white hover:bg-orange-600">Get a Free Quote</Button>
              <Button
                variant="outline"
                className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
              >
                <Phone className="mr-2 h-4 w-4" />
                Call Us
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
