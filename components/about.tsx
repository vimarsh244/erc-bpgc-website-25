"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Lightbulb, Users, Trophy, Rocket } from "lucide-react"

const stats = [
  { icon: Users, label: "Active Members", value: "150+" },
  { icon: Trophy, label: "Competitions Won", value: "25+" },
  { icon: Rocket, label: "Projects Completed", value: "100+" },
  { icon: Lightbulb, label: "Workshops Conducted", value: "50+" },
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-32 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">Who We </span>
            <span className="text-secondary">Are</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            The Electronics and Robotics Club is a student-run organization dedicated to fostering innovation,
            creativity, and technical excellence in the fields of electronics, robotics, and automation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors group"
            >
              <stat.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-br from-card to-muted border border-border rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We aim to provide a platform for students to explore their interests in electronics and robotics through
                hands-on projects, workshops, and competitions. Our club encourages collaboration, learning, and pushing
                the boundaries of what's possible.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Innovation
                </span>
                <span className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                  Collaboration
                </span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Excellence
                </span>
              </div>
            </div>
            <div className="relative h-64 md:h-full min-h-[300px]">
              <img
                src="/placeholder.svg?key=dm6uy"
                alt="ERC Workshop"
                className="rounded-xl object-cover w-full h-full glow"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
