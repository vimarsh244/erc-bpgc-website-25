"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github } from "lucide-react"

const projects = [
  {
    title: "Autonomous Drone",
    description: "AI-powered drone capable of autonomous navigation and object detection using computer vision.",
    image: "/placeholder.svg?key=q00yl",
    tags: ["AI", "Computer Vision", "Embedded Systems"],
    color: "primary",
  },
  {
    title: "Robotic Arm",
    description: "Six-axis robotic arm with precision control for pick-and-place operations.",
    image: "/placeholder.svg?key=b2211",
    tags: ["Robotics", "Control Systems", "Mechanics"],
    color: "secondary",
  },
  {
    title: "Smart Home System",
    description: "IoT-based home automation system with voice control and mobile app integration.",
    image: "/placeholder.svg?key=7tdr4",
    tags: ["IoT", "Mobile App", "Cloud"],
    color: "primary",
  },
  {
    title: "Line Following Bot",
    description: "High-speed line following robot optimized for competition racing.",
    image: "/placeholder.svg?key=uz16t",
    tags: ["Embedded", "Sensors", "PID Control"],
    color: "secondary",
  },
  {
    title: "Gesture Control",
    description: "Hand gesture recognition system for controlling devices without physical contact.",
    image: "/placeholder.svg?key=niofn",
    tags: ["ML", "Computer Vision", "HCI"],
    color: "primary",
  },
  {
    title: "Solar Tracker",
    description: "Dual-axis solar panel tracker that maximizes energy collection efficiency.",
    image: "/placeholder.svg?key=rsnur",
    tags: ["Renewable Energy", "Automation", "Sensors"],
    color: "secondary",
  },
]

export default function Projects() {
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
            <span className="text-foreground">Featured </span>
            <span className="text-primary">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Explore our innovative projects that push the boundaries of technology and creativity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group hover:border-primary transition-all duration-300 overflow-hidden h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 bg-${project.color}/10 text-${project.color} rounded-full text-xs font-medium`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full group/btn hover:bg-primary/10 hover:text-primary">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <Github className="mr-2 w-5 h-5" />
            View All Projects on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
