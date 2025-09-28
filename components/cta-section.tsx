"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Download, Play } from "lucide-react"
import { motion } from "framer-motion"
export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="container mx-auto px-4">

        <motion.div
            initial={{
              x:500,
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
         className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-12 text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-balance">
                  Ready to Transform Your <span className="text-primary">Farm</span>?
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
                  Join the agricultural revolution with Agro-Smart. Start with a pilot implementation and scale up as
                  you see the results.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" className="text-lg px-8 py-6 group">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
                <Button variant="ghost" size="lg" className="text-lg px-8 py-6">
                  <Download className="mr-2 h-5 w-5" />
                  Download Brochure
                </Button>
              </div>

              <div className="pt-8 border-t border-border/50">
                <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">$5K</div>
                    <div className="text-sm text-muted-foreground">Starting Investment</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">2-3</div>
                    <div className="text-sm text-muted-foreground">Seasons to ROI</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-sm text-muted-foreground">Monitoring Support</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
