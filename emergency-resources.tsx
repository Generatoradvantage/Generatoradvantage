import { AlertTriangle, Phone, FileText, Download, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmergencyResources() {
  const emergencyChecklist = [
    "Keep generator fuel tank filled and properly maintained",
    "Test generator monthly and after severe weather",
    "Store fresh fuel in approved containers",
    "Keep operator's manual accessible",
    "Have emergency contact numbers readily available",
    "Maintain carbon monoxide detectors",
    "Know how to manually operate garage door",
  ]

  const emergencyContacts = [
    {
      name: "Generator Advantage 24/7 Emergency Service",
      phone: "513-692-7200",
      priority: "high",
    },
    {
      name: "Duke Energy Power Outages",
      phone: "800-543-5599",
      priority: "medium",
    },
    {
      name: "Cincinnati Gas & Electric",
      phone: "800-544-6900",
      priority: "medium",
    },
  ]

  const resources = [
    {
      title: "Generator Quick Start Guide",
      description: "Step-by-step instructions for safely starting your generator",
      icon: FileText,
      action: "Download PDF",
    },
    {
      title: "Emergency Preparedness Kit",
      description: "Complete list of recommended emergency supplies",
      icon: Download,
      action: "Download Checklist",
    },
    {
      title: "Weather Alerts",
      description: "Sign up for local weather and power outage alerts",
      icon: ExternalLink,
      action: "Register Now",
    },
  ]

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center">
            <AlertTriangle className="mr-2 h-8 w-8 text-orange-500" />
            <h2 className="text-3xl font-bold">Emergency Resources</h2>
          </div>
          <p className="mx-auto max-w-2xl text-gray-600">
            Be prepared for power outages with these essential resources and emergency contacts.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Emergency Contacts */}
          <div className="rounded-lg border bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-xl font-bold">Emergency Contacts</h3>
            <div className="space-y-4">
              {emergencyContacts.map((contact, index) => (
                <div
                  key={index}
                  className={`rounded-lg ${contact.priority === "high" ? "bg-orange-50" : "bg-gray-50"} p-4`}
                >
                  <p className="font-medium">{contact.name}</p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="mt-1 flex items-center text-orange-500 hover:text-orange-600"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    {contact.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Checklist */}
          <div className="rounded-lg border bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-xl font-bold">Emergency Checklist</h3>
            <ul className="space-y-3">
              {emergencyChecklist.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2 mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-500">
                    {index + 1}
                  </span>
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Resources */}
          <div className="rounded-lg border bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-xl font-bold">Additional Resources</h3>
            <div className="space-y-4">
              {resources.map((resource, index) => (
                <div key={index} className="rounded-lg border p-4">
                  <div className="mb-3 flex items-center">
                    <resource.icon className="mr-2 h-5 w-5 text-orange-500" />
                    <h4 className="font-semibold">{resource.title}</h4>
                  </div>
                  <p className="mb-3 text-sm text-gray-600">{resource.description}</p>
                  <Button
                    variant="outline"
                    className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                  >
                    {resource.action}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
