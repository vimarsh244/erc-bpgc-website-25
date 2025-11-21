"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, User } from "lucide-react"

const posts = [
  {
    title: "Getting Started with ROS2 for Robotics",
    excerpt: "Learn the fundamentals of Robot Operating System 2 and how to build your first autonomous robot.",
    author: "Arjun Mehta",
    date: "Feb 15, 2024",
    readTime: "8 min read",
    image: "/placeholder.svg?key=vxnh0",
    category: "Tutorial",
  },
  {
    title: "Building a Custom PCB: From Design to Production",
    excerpt: "A comprehensive guide to designing and manufacturing your own printed circuit boards.",
    author: "Priya Sharma",
    date: "Feb 10, 2024",
    readTime: "12 min read",
    image: "/placeholder.svg?key=y7kvo",
    category: "Guide",
  },
  {
    title: "Our Journey at RoboMasters 2023",
    excerpt: "Reflections on competing at one of the world's largest robotics competitions.",
    author: "Team ERC",
    date: "Feb 5, 2024",
    readTime: "6 min read",
    image: "/placeholder.svg?key=cj2g9",
    category: "Experience",
  },
]

export default function Blog() {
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
            <span className="text-foreground">Latest from </span>
            <span className="text-primary">Our Blog</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Tutorials, project logs, and insights from our members.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group hover:border-primary transition-all duration-300 overflow-hidden h-full flex flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <p className="text-muted-foreground leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full group/btn hover:bg-primary/10 hover:text-primary">
                    Read More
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
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            View All Posts
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
