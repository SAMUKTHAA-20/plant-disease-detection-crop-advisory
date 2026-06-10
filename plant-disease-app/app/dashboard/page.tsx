import { Leaf, Camera, MessageCircle, TrendingUp, History, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">PlantCare AI</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome back, Farmer!</span>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Manage your crops and get AI-powered insights for better farming</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors cursor-pointer">
            <Link href="/disease-detection">
              <CardHeader className="pb-3">
                <Camera className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Disease Detection</CardTitle>
                <CardDescription>Upload plant images for instant AI diagnosis</CardDescription>
              </CardHeader>
            </Link>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors cursor-pointer">
            <Link href="/chatbot">
              <CardHeader className="pb-3">
                <MessageCircle className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">AI Assistant</CardTitle>
                <CardDescription>Chat with our AI for expert farming advice</CardDescription>
              </CardHeader>
            </Link>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors cursor-pointer">
            <Link href="/crop-advisory">
              <CardHeader className="pb-3">
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Crop Advisory</CardTitle>
                <CardDescription>Get recommendations based on soil & weather</CardDescription>
              </CardHeader>
            </Link>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors cursor-pointer">
            <Link href="/history">
              <CardHeader className="pb-3">
                <History className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">History</CardTitle>
                <CardDescription>View your past diagnoses and treatments</CardDescription>
              </CardHeader>
            </Link>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Diagnoses</CardTitle>
              <CardDescription>Your latest plant health checks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Tomato Leaf Blight</p>
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                  </div>
                  <span className="text-xs bg-destructive/20 text-destructive px-2 py-1 rounded">Disease Detected</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Rice Plant Health Check</p>
                    <p className="text-sm text-muted-foreground">1 day ago</p>
                  </div>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Healthy</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Wheat Rust Detection</p>
                    <p className="text-sm text-muted-foreground">3 days ago</p>
                  </div>
                  <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Early Stage</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weather & Soil Insights</CardTitle>
              <CardDescription>Current conditions for your location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Temperature</span>
                    <span className="text-primary">28°C</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Humidity</span>
                    <span className="text-primary">65%</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Soil Moisture</span>
                    <span className="text-primary">Good</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">pH Level</span>
                    <span className="text-primary">6.8</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View Detailed Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
