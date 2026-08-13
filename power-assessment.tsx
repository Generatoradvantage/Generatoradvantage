"use client"

import { useState } from "react"
import { Lightbulb, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface Question {
  id: number
  text: string
  options: string[]
  riskFactor: number[]
}

export function PowerAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      text: "How often do you experience power outages in your area?",
      options: [
        "Rarely (1-2 times per year)",
        "Occasionally (3-5 times per year)",
        "Frequently (6+ times per year)",
        "Very frequently (monthly or more)",
      ],
      riskFactor: [1, 2, 3, 4],
    },
    {
      id: 2,
      text: "Do you have any medical equipment that requires constant power?",
      options: [
        "No medical equipment",
        "Non-critical medical devices",
        "Important medical devices",
        "Life-sustaining medical equipment",
      ],
      riskFactor: [1, 2, 4, 5],
    },
    {
      id: 3,
      text: "What type of heating system do you use?",
      options: [
        "Gas furnace with battery backup",
        "Gas furnace without battery backup",
        "Electric furnace",
        "Heat pump system",
      ],
      riskFactor: [1, 2, 4, 3],
    },
    {
      id: 4,
      text: "Do you work from home or run a home-based business?",
      options: ["No home office", "Occasional remote work", "Regular remote work", "Full home-based business"],
      riskFactor: [1, 2, 3, 4],
    },
    {
      id: 5,
      text: "Do you have a sump pump or other water management system?",
      options: ["No sump pump", "Sump pump with battery backup", "Sump pump without backup", "Multiple sump pumps"],
      riskFactor: [1, 2, 4, 5],
    },
  ]

  const handleAnswer = (riskFactor: number) => {
    const newAnswers = [...answers, riskFactor]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const calculateRiskLevel = () => {
    const totalRisk = answers.reduce((acc, curr) => acc + curr, 0)
    const maxPossibleRisk = questions.length * 5
    const riskPercentage = (totalRisk / maxPossibleRisk) * 100

    if (riskPercentage >= 80) return "Critical"
    if (riskPercentage >= 60) return "High"
    if (riskPercentage >= 40) return "Moderate"
    return "Low"
  }

  const getRecommendation = () => {
    const riskLevel = calculateRiskLevel()
    switch (riskLevel) {
      case "Critical":
        return {
          text: "Immediate action recommended. Your power needs are critical and require a comprehensive backup solution.",
          generator: "22kW+ Generac Guardian",
          features: ["Whole-house coverage", "Smart management modules", "Mobile monitoring", "Priority service plan"],
        }
      case "High":
        return {
          text: "Strong recommendation for a whole-house generator system to protect your home and activities.",
          generator: "16-20kW Generac Guardian",
          features: ["Essential circuit coverage", "Mobile monitoring", "Automatic transfer switch"],
        }
      case "Moderate":
        return {
          text: "Consider a backup generator for essential systems and peace of mind.",
          generator: "10-14kW Generac Guardian",
          features: ["Partial house coverage", "Essential circuit backup", "Basic monitoring"],
        }
      default:
        return {
          text: "A basic backup solution might be sufficient for your needs.",
          generator: "7-10kW Generac PowerPact",
          features: ["Essential circuit coverage", "Manual transfer switch option"],
        }
    }
  }

  const resetAssessment = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
  }

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center justify-center">
            <Lightbulb className="mr-3 h-8 w-8 text-orange-500" />
            <h2 className="text-3xl font-bold">Power Vulnerability Assessment</h2>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg">
            {!showResults ? (
              <>
                <div className="mb-6">
                  <Progress value={((currentQuestion + 1) / questions.length) * 100} />
                  <p className="mt-2 text-sm text-gray-500">
                    Question {currentQuestion + 1} of {questions.length}
                  </p>
                </div>

                <h3 className="mb-6 text-xl font-semibold">{questions[currentQuestion].text}</h3>

                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start text-left hover:bg-orange-50 hover:text-orange-600"
                      onClick={() => handleAnswer(questions[currentQuestion].riskFactor[index])}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-6">
                <div className="rounded-lg bg-orange-50 p-6">
                  <h3 className="mb-2 text-xl font-semibold">Your Power Risk Level:</h3>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    <span className="text-lg font-bold text-orange-500">{calculateRiskLevel()}</span>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-xl font-semibold">Our Recommendation</h3>
                  <div className="rounded-lg border p-6">
                    <p className="mb-4 text-gray-600">{getRecommendation().text}</p>
                    <div className="mb-4">
                      <span className="font-semibold">Recommended Solution: </span>
                      <span className="text-orange-500">{getRecommendation().generator}</span>
                    </div>
                    <div>
                      <span className="font-semibold">Key Features:</span>
                      <ul className="mt-2 list-inside list-disc space-y-1">
                        {getRecommendation().features.map((feature, index) => (
                          <li key={index} className="text-gray-600">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button variant="outline" onClick={resetAssessment} className="flex-1 hover:bg-gray-100">
                    Start Over
                  </Button>
                  <Button className="flex-1 bg-orange-500 text-white hover:bg-orange-600">Get a Quote</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
