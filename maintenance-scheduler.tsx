"use client"

import type React from "react"

import { useState } from "react"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function MaintenanceScheduler() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "routine",
    preferredDate: "",
    preferredTime: "",
    generatorModel: "",
    comments: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl bg-gray-50 p-8 shadow-lg">
          <div className="mb-8 flex items-center justify-center">
            <Calendar className="mr-3 h-8 w-8 text-orange-500" />
            <h2 className="text-3xl font-bold">Schedule Maintenance</h2>
          </div>

          <p className="mb-8 text-center text-gray-600">
            Regular maintenance keeps your generator ready for when you need it most. Schedule your service appointment
            below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div>
              <Label>Service Type</Label>
              <RadioGroup
                value={formData.serviceType}
                onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="routine" id="routine" />
                  <Label htmlFor="routine">Routine Maintenance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="repair" id="repair" />
                  <Label htmlFor="repair">Repair Service</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="inspection" id="inspection" />
                  <Label htmlFor="inspection">Annual Inspection</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <Label htmlFor="preferredDate">Preferred Date</Label>
                <Input
                  id="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="preferredTime">Preferred Time</Label>
                <Select
                  value={formData.preferredTime}
                  onValueChange={(value) => setFormData({ ...formData, preferredTime: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (8AM - 12PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12PM - 4PM)</SelectItem>
                    <SelectItem value="evening">Evening (4PM - 7PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="generatorModel">Generator Model (if known)</Label>
              <Input
                id="generatorModel"
                value={formData.generatorModel}
                onChange={(e) => setFormData({ ...formData, generatorModel: e.target.value })}
                placeholder="e.g., Generac Guardian 22kW"
              />
            </div>

            <div>
              <Label htmlFor="comments">Additional Comments</Label>
              <textarea
                id="comments"
                value={formData.comments}
                onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                className="mt-1 h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                placeholder="Please provide any additional details about your service needs..."
              />
            </div>

            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" className="hover:bg-gray-100">
                Clear Form
              </Button>
              <Button type="submit" className="bg-orange-500 text-white hover:bg-orange-600">
                Schedule Service
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
