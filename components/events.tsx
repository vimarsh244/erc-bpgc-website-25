"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const events = [
  {
    title: "RoboWars 2024",
    date: "March 15-17, 2024",
    location: "Main Auditorium",
    attendees: "200+",
    description: "Annual robotics competition featuring combat robots, line followers, and autonomous challenges.",
    image: "/placeholder.svg?key=lv1rn",
    status: "upcoming",
  },
  {
    title: "PCB Design Workshop",
    date: "February 28, 2024",
    location: "Electronics Lab",
    attendees: "50+",
    description: "Hands-on workshop covering PCB design fundamentals using KiCAD and Eagle.",
    image: "/placeholder.svg?key=7v33x",
    status: "upcoming",
  },
  {
    title: "Arduino Bootcamp",
    date: "February 10-12, 2024",
    location: "Computer Lab",
    attendees: "80+",
    description: "Three-day intensive bootcamp for beginners to learn Arduino programming and electronics.",
    image: "/placeholder.svg?key=0jrta",
    status: "completed",
  },
]

export default function Events() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-32 px-4 relative z-10 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">Events & </span>
            <span className="text-secondary">Workshops</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Join us for exciting events, competitions, and learning opportunities throughout the year.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group hover:border-secondary transition-all duration-300 overflow-hidden h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        event.status === "upcoming"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {event.status === "upcoming" ? "Upcoming" : "Completed"}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl group-hover:text-secondary transition-colors">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      {event.attendees} Participants
                    </div>
                  </div>
                  {event.status === "upcoming" && (
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      Register Now
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            View All Events
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
