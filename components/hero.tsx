"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Zap, Cpu, Radio } from "lucide-react"
import { motion } from "framer-motion"

export default function Hero() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="max-w-7xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Floating icons */}
          <div className="flex justify-center gap-8 mb-8">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              className="text-primary"
            >
              <Zap className="w-12 h-12" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
              className="text-secondary"
            >
              <Cpu className="w-12 h-12" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
              className="text-primary"
            >
              <Radio className="w-12 h-12" />
            </motion.div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-balance">
            <span className="text-foreground">Electronics &</span>
            <br />
            <span className="text-primary glitch">Robotics Club</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Building the future, one circuit at a time. BITS Pilani K K Birla Goa Campus
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow text-lg px-8 py-6">
              Explore Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 py-6 bg-transparent"
            >
              Join the Club
            </Button>
          </div>
        </motion.div>

        <motion.button
          onClick={scrollToContent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-primary hover:text-primary/80 transition-colors"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
            <ArrowDown className="w-8 h-8" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
