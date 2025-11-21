import Link from "next/link"
import { ArrowRight, Cpu, Zap, Users, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MechCorner } from "@/components/mech-corner"
import { AnimatedTitle } from "@/components/animated-title"
import CircuitBackground from "@/components/circuit-background"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <CircuitBackground />
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden z-10">
        <div className="absolute inset-0 blueprint-grid opacity-20" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Caution stripe accent */}
            <div className="inline-block mb-6">
              <div className="caution-stripes h-2 w-32 opacity-60" />
            </div>

            <AnimatedTitle className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Electronics & Robotics Club
            </AnimatedTitle>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Building the future, one circuit at a time. Join BITS Goa's premier technical club for robotics,
              electronics, and innovation.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/projects">
                <Button size="lg" className="sketch-button group">
                  Explore Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="sketch-button bg-transparent">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-muted/30 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Cpu,
                title: "Innovation",
                description: "Cutting-edge projects in robotics and electronics",
              },
              {
                icon: Zap,
                title: "Workshops",
                description: "Hands-on learning experiences for all skill levels",
              },
              {
                icon: Users,
                title: "Community",
                description: "Connect with passionate makers and engineers",
              },
              {
                icon: Calendar,
                title: "Events",
                description: "Competitions, hackathons, and tech talks",
              },
            ].map((feature, index) => (
              <Card key={index} className="relative mech-panel border-2 hover:border-primary transition-colors group">
                <MechCorner position="top-left" />
                <MechCorner position="bottom-right" />
                <CardHeader>
                  <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-mono">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-16 md:py-24 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Projects</h2>
              <p className="text-muted-foreground">Check out what we've been building</p>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="sketch-button bg-transparent">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Autonomous Rover",
                category: "Robotics",
                description: "Self-navigating robot with computer vision and obstacle avoidance",
              },
              {
                title: "Smart Home System",
                category: "IoT",
                description: "IoT-based home automation with voice control and mobile app",
              },
              {
                title: "Drone Swarm",
                category: "Aerial",
                description: "Coordinated multi-drone system for aerial photography",
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="relative mech-panel border-2 hover:border-secondary transition-all group cursor-pointer"
              >
                <MechCorner position="top-right" />
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={`/public/${project.title}.jpg`}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono font-bold">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-mono group-hover:text-secondary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary/5 relative overflow-hidden z-10">
        <div className="absolute inset-0 blueprint-grid opacity-20" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Something Amazing?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join our community of makers, innovators, and tech enthusiasts at BITS Goa
            </p>
            <Link href="/team">
              <Button size="lg" className="sketch-button">
                Join the Team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
