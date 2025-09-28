"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, TrendingUp, Clock, Leaf } from "lucide-react"
import { motion } from "framer-motion"
export function CostAnalysis() {
  const costBreakdown = [
    { component: "Soil Sensors (pH, Moisture, Temp)", unitCost: "$30", quantity: "10", total: "$300" },
    { component: "IoT Gateway (Wi-Fi/LoRa)", unitCost: "$150", quantity: "1", total: "$150" },
    { component: "Drones (Basic Spraying Model)", unitCost: "$800", quantity: "2", total: "$1,600" },
    { component: "Irrigation System (Drip + Controller)", unitCost: "$500", quantity: "1 set", total: "$500" },
    { component: "Fertigation Unit", unitCost: "$400", quantity: "1", total: "$400" },
    { component: "Actuators (Valves, Fans)", unitCost: "$50", quantity: "6", total: "$300" },
    { component: "Microcontroller (ESP32)", unitCost: "$20", quantity: "5", total: "$100" },
    { component: "Cloud Subscription (1 year)", unitCost: "$200", quantity: "1", total: "$200" },
    { component: "Mobile/Web App Development", unitCost: "$1,000", quantity: "1", total: "$1,000" },
    { component: "Miscellaneous (Wiring, Labor)", unitCost: "—", quantity: "—", total: "$450" },
  ]

  const benefits = [
    {
      icon: TrendingUp,
      title: "ROI in 2-3 Seasons",
      description: "Increased yield and reduced inputs provide quick return on investment",
    },
    {
      icon: Clock,
      title: "64% Labor Reduction",
      description: "Significant decrease in manual monitoring and maintenance hours",
    },
    {
      icon: Leaf,
      title: "40% Resource Savings",
      description: "Optimized water and fertilizer usage reduces operational costs",
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Investment & <span className="text-primary">Returns</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Transparent pricing with proven ROI. Our system pays for itself through increased efficiency and reduced
            operational costs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="h-6 w-6 text-primary" />
                <span>Cost Breakdown</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {costBreakdown.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-border/50 last:border-0"
                  >
                    <div className="flex-1">
                      <span className="text-sm font-medium">{item.component}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-primary">{item.total}</span>
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t-2 border-primary/20">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total Estimated Cost</span>
                    <Badge variant="default" className="text-lg px-4 py-2">
                      ~$5,000
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> Costs may vary by country and suppliers. Does not include manual sowing or
                  harvesting tools.
                </p>
              </div>
            </CardContent>
          </Card>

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
           className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Economic Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <benefit.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-accent/20 bg-accent/5">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="text-2xl">🏆</div>
                  <h3 className="font-bold text-lg">Pilot Project Results</h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">↓41.7%</div>
                      <div className="text-xs text-muted-foreground">Water Usage</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">↑36%</div>
                      <div className="text-xs text-muted-foreground">Yield/Acre</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">↓64%</div>
                      <div className="text-xs text-muted-foreground">Labor Hours</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
