import { Wrench, Target, Lightbulb, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MechCorner } from "@/components/mech-corner"
import Image from "next/image"

export default function AboutPage() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-block mb-4">
            <div className="caution-stripes h-2 w-24 opacity-60" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            The Electronics and Robotics Club (ERC) of BITS Goa is a diverse group of students with interests ranging from electronics to machine learning to mechanical design. Founded in 2008, it is one of the oldest clubs on campus and has evolved into a platform to learn and experiment with various aspects of science and engineering and to apply them in robotics.
          </p>
        </div>

        {/* About Content */}
        <div className="max-w-4xl mx-auto mb-16 space-y-6 text-muted-foreground">
          <p>
            This Club is a great place not only for electronics engineers but also mechanical enthusiasts and dynamic coders. We are organised into multiple teams working on a wide range of projects including hardware design, open source libraries and even full robots from scratch! Members are also encouraged to exchange experiences and expertise and we hold weekly discussion sessions, demonstrations and presentations for exactly that.
          </p>
          <p>
            Over the years, the Club has shifted its focus from competing in robotics competitions to taking on more research oriented projects and problem statements with real world applications. With robotics being a rapidly changing field, we strive to keep up with the latest developments in both research and industry while also learning about various subfields in detail. Apart from this, we frequently work on exhibition projects to display during the annual technical fest on the campus and other events throughout the year.
          </p>
          <p>
            We are open to anyone with a general interest in engineering and who wants to explore robotics, so feel free to get in touch with us.
          </p>
        </div>

        {/* Team Photo */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <Image
            src="/img/people/2022_batch/TeamERC_2024.jpeg"
            alt="ERC Team 2023-2024"
            width={1200}
            height={800}
            className="rounded-lg border-2 border-border"
          />
          <h3 className="text-xl font-bold mt-4 font-mono">2023-2024</h3>
        </div>

        {/* What We Do */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: "Technical Workshops",
                description: "Regular hands-on workshops covering Arduino, PCB design, robotics, IoT, and more",
              },
              {
                icon: Award,
                title: "Competitions",
                description: "Participate in national and international robotics competitions and hackathons",
              },
              {
                icon: Lightbulb,
                title: "Project Development",
                description: "Work on cutting-edge projects from autonomous robots to smart systems",
              },
            ].map((item, index) => (
              <Card key={index} className="mech-panel border-2 hover:border-primary transition-colors relative">
                <MechCorner position="top-right" />
                <CardHeader>
                  <div className="w-12 h-12 rounded-sm bg-accent/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="font-mono">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
