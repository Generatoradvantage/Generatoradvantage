"use client"

import { useState } from "react"
import { Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export function GeneratorCalculator() {
  const [squareFootage, setSquareFootage] = useState("")
  const [appliances, setAppliances] = useState({
    centralAC: false,
    refrigerator: false,
    waterHeater: false,
    furnace: false,
    wellPump: false,
    summerPump: false,
    lights: false,
    computers: false,
  })
  const [result, setResult] = useState<string | null>(null)

  const handleCalculate = () => {
    const footage = Number.parseInt(squareFootage) || 0

    // Basic calculation logic - this would be more sophisticated in a real app
    let recommendedKW = 0

    // Base on square footage
    if (footage <= 1000) recommendedKW += 7
    else if (footage <= 2000) recommendedKW += 12
    else if (footage <= 3000) recommendedKW += 16
    else recommendedKW += 22

    // Add for major appliances
    if (appliances.centralAC) recommendedKW += 5
    if (appliances.waterHeater) recommendedKW += 4
    if (appliances.wellPump) recommendedKW += 3
    if (appliances.summerPump) recommendedKW += 2

    // Determine recommendation
    let recommendation = ""
    if (recommendedKW <= 10) recommendation = "Generac PowerPact 7.5kW"
    else if (recommendedKW <= 15) recommendation = "Generac Guardian 16kW"
    else if (recommendedKW <= 20) recommendation = "Generac Guardian 20kW"
    else recommendation = "Generac Guardian 22kW or larger"

    setResult(
      `Based on your home size and selected appliances, we recommend a ${recommendation} generator. Contact us for a personalized assessment.`,
    )
  }

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow-lg">
          <div className="mb-8 flex items-center justify-center">
            <Calculator className="mr-3 h-8 w-8 text-orange-500" />
            <h2 className="text-3xl font-bold">Generator Size Calculator</h2>
          </div>

          <p className="mb-6 text-center text-gray-600">
            Find out what size generator you need by entering your home details below.
          </p>

          <div className="mb-6">
            <Label htmlFor="squareFootage">Home Square Footage</Label>
            <Input
              id="squareFootage"
              type="number"
              placeholder="Enter square footage"
              value={squareFootage}
              onChange={(e) => setSquareFootage(e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="mb-6">
            <p className="mb-2 font-medium">Select appliances you want to power during an outage:</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {Object.entries(appliances).map(([key, value], index) => {
                const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())
                return (
                  <div key={index} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={value}
                      onCheckedChange={(checked) => setAppliances({ ...appliances, [key]: checked === true })}
                    />
                    <Label htmlFor={key}>{label}</Label>
                  </div>
                )
              })}
            </div>
          </div>

          <Button onClick={handleCalculate} className="w-full bg-orange-500 text-white hover:bg-orange-600">
            Calculate Recommended Size
          </Button>

          {result && <div className="mt-6 rounded-lg bg-green-50 p-4 text-center text-green-800">{result}</div>}
        </div>
      </div>
    </section>
  )
}
