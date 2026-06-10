"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  CloudRain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Leaf,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

interface SoilData {
  ph: number
  nitrogen: number
  phosphorus: number
  potassium: number
  organicMatter: number
  moisture: number
}

interface WeatherData {
  temperature: number
  humidity: number
  rainfall: number
  windSpeed: number
  uvIndex: number
  forecast: string
}

interface CropRecommendation {
  crop: string
  suitability: "Excellent" | "Good" | "Fair" | "Poor"
  score: number
  reasons: string[]
  tips: string[]
}

export default function CropAdvisoryPage() {
  const [location, setLocation] = useState("")
  const [cropType, setCropType] = useState("")
  const [soilData, setSoilData] = useState<SoilData>({
    ph: 6.5,
    nitrogen: 45,
    phosphorus: 25,
    potassium: 180,
    organicMatter: 3.2,
    moisture: 65,
  })
  const [weatherData] = useState<WeatherData>({
    temperature: 28,
    humidity: 68,
    rainfall: 12,
    windSpeed: 8,
    uvIndex: 7,
    forecast: "Partly cloudy with chance of rain",
  })
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleSoilDataChange = (field: keyof SoilData, value: number) => {
    setSoilData((prev) => ({ ...prev, [field]: value }))
  }

  const generateRecommendations = async () => {
    setIsAnalyzing(true)

    // Simulate analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const mockRecommendations: CropRecommendation[] = [
      {
        crop: "Rice",
        suitability: "Excellent",
        score: 92,
        reasons: [
          "Optimal pH level for rice cultivation (6.5)",
          "Good moisture content supports rice growth",
          "Current weather conditions favor rice planting",
          "Adequate nitrogen levels for healthy growth",
        ],
        tips: [
          "Plant during the current season for best results",
          "Monitor water levels regularly",
          "Consider organic fertilizer to boost organic matter",
          "Watch for pest activity in humid conditions",
        ],
      },
      {
        crop: "Tomato",
        suitability: "Good",
        score: 78,
        reasons: [
          "pH level is suitable for tomato cultivation",
          "Good potassium levels support fruit development",
          "Temperature range is favorable",
        ],
        tips: [
          "Improve drainage to prevent root rot",
          "Add phosphorus fertilizer for better flowering",
          "Provide support structures for plants",
          "Monitor for blight in humid conditions",
        ],
      },
      {
        crop: "Wheat",
        suitability: "Fair",
        score: 65,
        reasons: [
          "Moderate nitrogen levels",
          "pH is within acceptable range",
          "Current temperature may be slightly high",
        ],
        tips: [
          "Wait for cooler weather to plant",
          "Increase nitrogen fertilization",
          "Ensure proper field preparation",
          "Consider drought-resistant varieties",
        ],
      },
      {
        crop: "Cotton",
        suitability: "Poor",
        score: 45,
        reasons: [
          "High moisture content not ideal for cotton",
          "Phosphorus levels are low",
          "Current weather conditions not optimal",
        ],
        tips: [
          "Improve field drainage before planting",
          "Add phosphorus-rich fertilizers",
          "Wait for drier conditions",
          "Consider alternative crops for this season",
        ],
      },
    ]

    setRecommendations(mockRecommendations)
    setIsAnalyzing(false)
  }

  const getSuitabilityColor = (suitability: string) => {
    switch (suitability) {
      case "Excellent":
        return "bg-primary/20 text-primary"
      case "Good":
        return "bg-accent/20 text-accent"
      case "Fair":
        return "bg-yellow-500/20 text-yellow-600"
      case "Poor":
        return "bg-destructive/20 text-destructive"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-primary"
    if (score >= 60) return "text-accent"
    if (score >= 40) return "text-yellow-600"
    return "text-destructive"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Crop Advisory</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Smart Crop Advisory System</h1>
            <p className="text-muted-foreground">
              Get data-driven crop recommendations based on soil conditions and weather patterns
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Input Panel */}
            <div className="lg:col-span-1 space-y-6">
              {/* Location & Crop Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Farm Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="Tamil Nadu, India"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cropType">Current Crop (Optional)</Label>
                    <Select value={cropType} onValueChange={setCropType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crop type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="tomato">Tomato</SelectItem>
                        <SelectItem value="cotton">Cotton</SelectItem>
                        <SelectItem value="sugarcane">Sugarcane</SelectItem>
                        <SelectItem value="maize">Maize</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Soil Parameters */}
              <Card>
                <CardHeader>
                  <CardTitle>Soil Parameters</CardTitle>
                  <CardDescription>Enter your soil test results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>pH Level: {soilData.ph}</Label>
                    <Input
                      type="range"
                      min="4"
                      max="9"
                      step="0.1"
                      value={soilData.ph}
                      onChange={(e) => handleSoilDataChange("ph", Number.parseFloat(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Acidic (4)</span>
                      <span>Neutral (7)</span>
                      <span>Alkaline (9)</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Nitrogen (N): {soilData.nitrogen} ppm</Label>
                    <Input
                      type="range"
                      min="0"
                      max="100"
                      value={soilData.nitrogen}
                      onChange={(e) => handleSoilDataChange("nitrogen", Number.parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Phosphorus (P): {soilData.phosphorus} ppm</Label>
                    <Input
                      type="range"
                      min="0"
                      max="50"
                      value={soilData.phosphorus}
                      onChange={(e) => handleSoilDataChange("phosphorus", Number.parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Potassium (K): {soilData.potassium} ppm</Label>
                    <Input
                      type="range"
                      min="0"
                      max="300"
                      value={soilData.potassium}
                      onChange={(e) => handleSoilDataChange("potassium", Number.parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Organic Matter: {soilData.organicMatter}%</Label>
                    <Input
                      type="range"
                      min="0"
                      max="10"
                      step="0.1"
                      value={soilData.organicMatter}
                      onChange={(e) => handleSoilDataChange("organicMatter", Number.parseFloat(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Soil Moisture: {soilData.moisture}%</Label>
                    <Input
                      type="range"
                      min="0"
                      max="100"
                      value={soilData.moisture}
                      onChange={(e) => handleSoilDataChange("moisture", Number.parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </CardContent>
              </Card>

              <Button onClick={generateRecommendations} className="w-full" disabled={isAnalyzing}>
                {isAnalyzing ? "Analyzing..." : "Get Crop Recommendations"}
              </Button>
            </div>

            {/* Results Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Weather Conditions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sun className="h-5 w-5" />
                    Current Weather Conditions
                  </CardTitle>
                  <CardDescription>Real-time weather data for your location</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-orange-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="font-semibold">{weatherData.temperature}°C</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Humidity</p>
                        <p className="font-semibold">{weatherData.humidity}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <CloudRain className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-sm text-muted-foreground">Rainfall</p>
                        <p className="font-semibold">{weatherData.rainfall}mm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wind className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Wind Speed</p>
                        <p className="font-semibold">{weatherData.windSpeed} km/h</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-yellow-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">UV Index</p>
                        <p className="font-semibold">{weatherData.uvIndex}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm">
                      <strong>Forecast:</strong> {weatherData.forecast}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Crop Recommendations */}
              {recommendations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Leaf className="h-5 w-5" />
                      Crop Recommendations
                    </CardTitle>
                    <CardDescription>Based on your soil conditions and current weather</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recommendations.map((rec, index) => (
                        <div key={index} className="border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <h3 className="text-lg font-semibold">{rec.crop}</h3>
                              <Badge className={getSuitabilityColor(rec.suitability)}>{rec.suitability}</Badge>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">Suitability Score</p>
                              <p className={`text-2xl font-bold ${getScoreColor(rec.score)}`}>{rec.score}%</p>
                            </div>
                          </div>

                          <Progress value={rec.score} className="mb-4" />

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold mb-2 flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-primary" />
                                Why This Crop Works
                              </h4>
                              <ul className="space-y-1">
                                {rec.reasons.map((reason, idx) => (
                                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    {reason}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2 flex items-center gap-2">
                                <AlertTriangle className="h-4 w-4 text-accent" />
                                Recommended Actions
                              </h4>
                              <ul className="space-y-1">
                                {rec.tips.map((tip, idx) => (
                                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <span className="text-accent mt-1">•</span>
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {isAnalyzing && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Analyzing soil conditions and weather data...</p>
                  </CardContent>
                </Card>
              )}

              {recommendations.length === 0 && !isAnalyzing && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Adjust your soil parameters and click "Get Crop Recommendations" to see personalized advice
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
