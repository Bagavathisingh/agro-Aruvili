"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Leaf, Droplets, Camera, Zap } from "lucide-react"
import {motion} from "framer-motion"
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[url('/agricultural-field-with-iot-sensors-and-drones.jpg')] bg-cover bg-center opacity-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="text-sm font-medium">
            🌾 Farming the Future
          </Badge>

          <motion.h1 
          initial={{
            opacity:0,
            scale:0.6
          }}
          whileInView={{
            opacity:1,
            scale:1
          }}
          transition={{
            duration:1,
            ease:"easeInOut"
          }}
          className="text-5xl md:text-7xl font-bold text-balance leading-tight">
            <span className="text-primary">Aruvili</span>
            <br />
            Fully-Automated
            <br />
            <span className="text-accent">Smart Farming</span>
          </motion.h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            A modern approach to precision agriculture. Automate monitoring, irrigation, pest control, and climate
            management while keeping the human touch in sowing and harvesting.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 py-6">
              Explore the System
            </Button>
            <Button size="lg" className="text-lg px-8 py-6 text-green-400 border-green-500 border hover:text-white hover:bg-green-400 bg-transparent">
              View Demo
            </Button>
          </div>

          {/* Feature Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 -mt pt-16 border-t border-border/50">

            <div 
            className="flex flex-col items-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <span className="text-sm font-medium">Crop Monitoring</span>
            </div>

            <div
             className="flex flex-col items-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10">
                <Droplets className="h-8 w-8 text-primary" />
              </div>
              <span className="text-sm font-medium">Smart Irrigation</span>
            </div>

            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10">
                <Camera className="h-8 w-8 text-primary" />
              </div>
              <span className="text-sm font-medium">Pest Detection</span>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <span className="text-sm font-medium">Climate Control</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
