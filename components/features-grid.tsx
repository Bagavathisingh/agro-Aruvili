"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Thermometer, Droplets, Bug, Smartphone, Camera, Gauge } from "lucide-react"
import { motion } from "framer-motion"
export function FeaturesGrid() {
  const features = [
    {
      icon: Gauge,
      title: "IoT Soil Monitoring",
      description: "Real-time sensors track pH, moisture, and temperature levels for optimal growing conditions.",
      image: "/soil-sensors-in-agricultural-field.jpg",
    },
    {
      icon: Camera,
      title: "Crop Health Detection",
      description: "Drones and AI analyze NDVI data for early disease detection and crop health assessment.",
      image: "/drone-scanning-crop-field-for-health-analysis.jpg",
    },
    {
      icon: Droplets,
      title: "Smart Irrigation",
      description: "Automated drip and sprinkler systems optimize water usage based on real-time soil data.",
      image: "/smart-irrigation-system-with-automated-sprinklers.jpg",
    },
    {
      icon: Bug,
      title: "Pest Control",
      description: "AI-powered cameras detect pest zones for targeted spraying, reducing chemical usage.",
      image: "/pest-detection-system-with-targeted-spraying.jpg",
    },
    {
      icon: Thermometer,
      title: "Climate Control",
      description: "Greenhouse automation manages temperature, humidity, CO₂, and ventilation systems.",
      image: "/smart-greenhouse-climate-control-system.jpg",
    },
    {
      icon: Smartphone,
      title: "Mobile Dashboard",
      description: "Real-time alerts and monitoring through mobile and web applications for remote management.",
      image: "/mobile-app-dashboard-for-farm-management.jpg",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            <span className="text-primary">Smart Features</span> for Modern Farming
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Our comprehensive system integrates cutting-edge technology to automate and optimize every aspect of your
            farming operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-2 h-100 p-5 bg-green-100 rounded-lg flex flex-col gap-5 shadow-lg overflow-hidden"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
                <img
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 rounded-xl transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 p-2 bg-background/90 rounded-lg">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-balance">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{feature.description}</p>
              </CardContent>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
