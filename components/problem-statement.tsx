"use client"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingDown, Users, BarChart3, AlertTriangle } from "lucide-react"
import { motion } from "framer-motion"
export function ProblemStatement() {
  const challenges = [
    {
      icon: Users,
      title: "Labor-Intensive Operations",
      description: "Traditional farming requires extensive manual labor for monitoring and maintenance tasks.",
    },
    {
      icon: TrendingDown,
      title: "Resource Overuse",
      description: "Inefficient use of water, fertilizer, and pesticides leads to waste and environmental impact.",
    },
    {
      icon: BarChart3,
      title: "Lack of Real-Time Data",
      description:
        "Farmers operate without immediate insights into soil conditions, crop health, and environmental factors.",
    },
    {
      icon: AlertTriangle,
      title: "Unpredictable Yields",
      description: "Without precise monitoring, crop yields remain inconsistent and difficult to optimize.",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Challenges in <span className="text-primary">Traditional Farming</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Modern agriculture faces significant challenges that impact efficiency, sustainability, and profitability.
            Our smart farming system addresses these critical issues.
          </p>
        </div>

        <motion.div 
        initial={{
          y:100,
          opacity:0
        }}
        whileInView={{
          y:0,
          opacity:1
        }}
        transition={{
          duration:2,
          type:"spring"
        }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((challenge, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl shadow-black bg-green-300 hover:scale-102 transition duration-500 ease-in-out">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
                  <challenge.icon className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold text-balance">{challenge.title}</h3>
                <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{challenge.description}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-green-200 p-6 rounded-lg border">
            <div className="text-3xl">🌍</div>
            <div className="text-left">
              <h3 className="font-semibold text-lg">Global Food Demand Rising</h3>
              <p className="text-muted-foreground">
                With growing population and climate challenges, sustainable farming solutions are essential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
