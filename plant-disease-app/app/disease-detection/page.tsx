"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Camera, Upload, Leaf, ArrowLeft, Loader2, CheckCircle, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import Image from "next/image"

interface DiagnosisResult {
  disease: string
  confidence: number
  severity: "Low" | "Medium" | "High"
  treatment: string[]
  prevention: string[]
  description: string
}

export default function DiseaseDetectionPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null)
  const [isCameraMode, setIsCameraMode] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setDiagnosisResult(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraMode(true)
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert("Unable to access camera. Please check permissions.")
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext("2d")

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      if (context) {
        context.drawImage(video, 0, 0)
        const imageData = canvas.toDataURL("image/jpeg")
        setSelectedImage(imageData)
        setIsCameraMode(false)

        // Stop camera stream
        const stream = video.srcObject as MediaStream
        stream?.getTracks().forEach((track) => track.stop())
      }
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    setAnalysisProgress(0)

    // Simulate AI analysis with progress updates
    const progressInterval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + 10
      })
    }, 200)

    // Simulate API call to AI service
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock diagnosis result
    const mockResult: DiagnosisResult = {
      disease: "Tomato Late Blight",
      confidence: 94,
      severity: "High",
      description:
        "Late blight is a serious fungal disease that affects tomato plants, causing dark spots on leaves and stems. It can spread rapidly in humid conditions.",
      treatment: [
        "Apply copper-based fungicide immediately",
        "Remove and destroy affected plant parts",
        "Improve air circulation around plants",
        "Reduce watering frequency",
      ],
      prevention: [
        "Plant resistant varieties when possible",
        "Ensure proper spacing between plants",
        "Water at soil level, not on leaves",
        "Apply preventive fungicide sprays",
        "Monitor weather conditions for high humidity",
      ],
    }

    setAnalysisProgress(100)
    setDiagnosisResult(mockResult)
    setIsAnalyzing(false)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Low":
        return "bg-primary/20 text-primary"
      case "Medium":
        return "bg-accent/20 text-accent"
      case "High":
        return "bg-destructive/20 text-destructive"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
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
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Disease Detection</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">AI Plant Disease Detection</h1>
            <p className="text-muted-foreground">
              Upload or capture a photo of your plant for instant AI-powered disease diagnosis
            </p>
          </div>

          {/* Camera Mode */}
          {isCameraMode && (
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="text-center">
                  <video ref={videoRef} autoPlay playsInline className="w-full max-w-md mx-auto rounded-lg mb-4" />
                  <canvas ref={canvasRef} className="hidden" />
                  <div className="flex gap-4 justify-center">
                    <Button onClick={capturePhoto} size="lg">
                      <Camera className="h-5 w-5 mr-2" />
                      Capture Photo
                    </Button>
                    <Button variant="outline" onClick={() => setIsCameraMode(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upload Section */}
          {!isCameraMode && !selectedImage && (
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="border-2 border-dashed border-border rounded-lg p-12 mb-6">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Upload Plant Image</h3>
                    <p className="text-muted-foreground mb-6">
                      Choose a clear photo of the affected plant leaves or stems
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        size="lg"
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Upload className="h-5 w-5 mr-2" />
                        Choose File
                      </Button>
                      <Button onClick={startCamera} variant="outline" size="lg">
                        <Camera className="h-5 w-5 mr-2" />
                        Use Camera
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">Supported formats: JPG, PNG, WebP • Max size: 10MB</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Selected Image & Analysis */}
          {selectedImage && !isCameraMode && (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Image Preview */}
              <Card>
                <CardHeader>
                  <CardTitle>Plant Image</CardTitle>
                  <CardDescription>Review your uploaded image before analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-muted mb-4">
                    <Image
                      src={selectedImage || "/placeholder.svg"}
                      alt="Plant image for analysis"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={analyzeImage} disabled={isAnalyzing} className="flex-1">
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Analyze Image
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedImage(null)
                        setDiagnosisResult(null)
                      }}
                    >
                      Upload New
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Analysis Results */}
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                  <CardDescription>AI-powered disease detection and recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  {isAnalyzing && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        <span className="text-sm">Analyzing plant image...</span>
                      </div>
                      <Progress value={analysisProgress} className="w-full" />
                      <p className="text-xs text-muted-foreground">
                        Our AI is examining the image for signs of disease
                      </p>
                    </div>
                  )}

                  {diagnosisResult && (
                    <div className="space-y-6">
                      {/* Disease Identification */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg">{diagnosisResult.disease}</h3>
                          <Badge className={getSeverityColor(diagnosisResult.severity)}>
                            {diagnosisResult.severity} Risk
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-sm text-muted-foreground">Confidence:</span>
                          <span className="font-medium text-primary">{diagnosisResult.confidence}%</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{diagnosisResult.description}</p>
                      </div>

                      {/* Treatment Recommendations */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-destructive" />
                          Immediate Treatment
                        </h4>
                        <ul className="space-y-2">
                          {diagnosisResult.treatment.map((step, index) => (
                            <li key={index} className="text-sm flex items-start gap-2">
                              <span className="bg-destructive/20 text-destructive rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mt-0.5">
                                {index + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Prevention Tips */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          Prevention Tips
                        </h4>
                        <ul className="space-y-2">
                          {diagnosisResult.prevention.map((tip, index) => (
                            <li key={index} className="text-sm flex items-start gap-2">
                              <span className="bg-primary/20 text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mt-0.5">
                                {index + 1}
                              </span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button className="w-full bg-transparent" variant="outline">
                        Save to History
                      </Button>
                    </div>
                  )}

                  {!isAnalyzing && !diagnosisResult && (
                    <div className="text-center py-8">
                      <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Click "Analyze Image" to start the diagnosis</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
