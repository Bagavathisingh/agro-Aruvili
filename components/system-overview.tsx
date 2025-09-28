"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Circle } from "lucide-react"
import { motion } from "framer-motion"
export function SystemOverview() {
  const automatedFeatures = [
    "Real-time soil monitoring",
    "Smart irrigation control",
    "Pest detection & targeted spraying",
    "Climate management",
    "Crop health analysis",
    "Fertigation systems",
  ]

  const manualFeatures = ["Seeding & planting", "Harvesting operations"]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            What Is <span className="text-primary">Agro-Smart</span>?
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            A semi-automated precision farming system that automates key agricultural processes while maintaining human
            control over critical stages like sowing and harvesting.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
          initial={{
            y:100,
            opacity:0
          }}
          whileInView={{
            y:0,
            opacity:1,
            transition:{
              duration:1,
              ease:"easeInOut"
            }
          }}
           className="space-y-8">
            <Card className="border-primary/20 bg-green-400">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary text-black rounded-full"></div>
                  <span>Automated Operations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {automatedFeatures.map((feature, index) => (
                  <div key={index} className="flex  items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-md text-white">{feature}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-accent/20 bg-green-400">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span>Manual Operations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {manualFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Circle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-md text-white">{feature}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <div className="relative">
            <motion.div 
            initial={{
              x:700,
              opacity:0
            }}
            whileInView={{
              x:0,
              opacity:1,
              transition:{
                duration:2,
                ease:"easeInOut"
              }
            }}
            className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 flex items-center justify-center">
              <img
                src="/drone.jpeg"
                alt="System Architecture"
                className="w-full h-full rotate-6 drop-shadow-2xl drop-shadow-black rounded-xl object-contain"
              />
            </motion.div>
            <div className="absolute -top-4 -right-4">
              <Badge variant="secondary" className="text-xs">
                IoT Enabled
              </Badge>
            </div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 bg-green-400 p-10 rounded-lg">
          <div className="text-center space-y-4">
            <div className="text-3xl font-bold text-black">85%</div>
            <p className="text-white">Reduction in manual monitoring</p>
          </div>
          <div className="text-center space-y-4">
            <div className="text-3xl font-bold text-black">40%</div>
            <p className="text-white">Water usage optimization</p>
          </div>
          <div className="text-center space-y-4">
            <div className="text-3xl font-bold text-black">60%</div>
            <p className="text-white">Increase in crop yield</p>
          </div>
        </div>
      </div>
    </section>
  )
}
