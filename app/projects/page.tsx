import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MechCorner } from "@/components/mech-corner"
import { ExternalLink } from "lucide-react"
import Image from "next/image"

const ongoingProjects = [
  {
    slug: "spiderbot",
    title: "SpiderBot",
    image: "/img/projects/spiderbot.jpg",
    teamLeads: "Garv Gupta | Adarsh Gopalakrishnan | Akshat Tubki",
    description: "A six-legged round body Hexapod designed to study and develop walking gaits, trajectories and controllers for traversing any terrain.",
    github: "https://github.com/ERC-BPGC/SpiderBot",
    status: "Ongoing",
  },
  {
    slug: "vulcan",
    title: "Vulcan",
    image: "/img/projects/vulcan.jpeg",
    teamLeads: "Parth Shah | Ritwik Sharma | Sharvil Potdar",
    description: "A humanoid head being built to replicate human-like features such as blinking, eye contact, and mouth movement while speaking.",
    github: "https://github.com/ERC-BPGC/project-vulcan",
    status: "Ongoing",
  },
  {
    slug: "snakebot",
    title: "SnakeBot",
    image: "/img/projects/SnakeBot_v1.jpeg",
    teamLeads: "Harsh Jain | Hritik Joglekar",
    description: "A modular, wheel-less robot with universal joints giving 2 DOF at each joint, designed to implement various snake-like motions.",
    github: "https://github.com/ERC-BPGC/SnakeBot",
    status: "Ongoing",
  },
  {
    slug: "quadruped",
    title: "Quadruped",
    image: "/img/projects/Quadruped_placeholder.png",
    teamLeads: "Ritwik Sharma | Snigdha Semwal",
    description: "Designing and Building a 12 DoF Quadruped from scratch.",
    github: "https://github.com/ERC-BPGC/quadruped",
    status: "Ongoing",
  },
  {
    slug: "drone-automation",
    title: "Drone Automation",
    image: "/img/projects/DroneAuto_Placeholder.png",
    teamLeads: "Nayan Gogari",
    description: "Making an Autonomous Drone with a goal to catch a moving obstacle like a tennis ball.",
    github: "https://github.com/ERC-BPGC/",
    status: "Ongoing",
  },
  {
    slug: "robotic-arm-v2",
    title: "Robotic Arm v2",
    image: "/img/projects/RoboticArm_v2_placeholder_moveo.jpg",
    teamLeads: "Ayush Tiwari | Ansh Parmeshwar",
    description: "Building v2 for Robotic Arm Project with 6 degrees of freedom.",
    github: "https://github.com/ERC-BPGC/RoboticArm",
    status: "Ongoing",
  },
]

const completedProjects = [
  {
    slug: "robotic-arm",
    title: "Robotic Arm (3 DoF)",
    image: "/img/projects/romanov.jpeg",
    teamLeads: "Ninaad Kotasthane",
    description: "A robust robotic arm with 5 DOF, forward and inverse kinematic control, capable of autonomous operation, object detection, and playing chess.",
    github: "https://github.com/ERC-BPGC/RoboticArm",
    status: "Completed",
  },
  {
    slug: "air-hockey",
    title: "Air Hockey",
    image: "/img/projects/AirHockey.png",
    teamLeads: "Ritwik Sharma",
    description: "An interactive demonstration for Quark '24 featuring a Neural Network agent trained using imitation learning to play air hockey.",
    github: "https://github.com/Maker-Rat/Air_Hockey_RL",
    status: "Completed",
  },
  {
    slug: "carborone",
    title: "Carborone",
    image: "/img/projects/carborone.jpeg",
    teamLeads: "Vinay Sabarad",
    description: "An autonomous drone car that can analyze the environment using OpenCV and decide whether to move on ground or fly to avoid obstacles.",
    github: "https://github.com/4825vinay/Project-Carborone",
    status: "Completed",
  },
  {
    slug: "swarmbots-2",
    title: "SwarmBots 2.0",
    image: "/img/projects/swarm_bots_2.jpg",
    teamLeads: "Arjun Puthli",
    description: "A swarm of autonomous mobile robots implementing collective decision-making algorithms for coordinated behavior.",
    github: "https://github.com/ERC-BPGC/swarm_bots",
    status: "Completed",
  },
  {
    slug: "trotbot",
    title: "Trotbot",
    image: "/img/projects/trotbot.jpeg",
    teamLeads: "Vishnu Rajgopal | Shantanu Deshmukh",
    description: "A multipurpose omni-directional robot designed to serve autonomously in indoor environments for package delivery and surveillance.",
    github: "https://github.com/ERC-BPGC/Trotbot",
    status: "Completed",
  },
  {
    slug: "acoustic-camera",
    title: "Acoustic Camera",
    image: "/img/projects/acoustic_camera.jpg",
    teamLeads: "Tanay Patni and Sahil Shingote",
    description: "A low-cost acoustic camera using multiple microphones and signal processing to locate sound sources for noise reduction applications.",
    github: "https://github.com/ERC-BPGC/echoslam_ROS",
    status: "Completed",
  },
  {
    slug: "gennav",
    title: "GenNav",
    image: "/img/projects/gennav.png",
    teamLeads: "Atharv Sonwane",
    description: "A general purpose Python library for path planning in robotics with algorithms, motion controllers, and optimization utilities.",
    github: "https://github.com/ERC-BPGC/gennav",
    status: "Completed",
  },
  {
    slug: "quadruped-bhaagwati",
    title: "Quadruped a.k.a. Bhaagwati",
    image: "/img/projects/quadruped.png",
    teamLeads: "Mohit Gupta",
    description: "A four-legged robot mimicking animal gaits like trot, bound, and canter with ROS integration and IMU-based stabilization.",
    github: "https://github.com/MohitGupta007/Quadruped_BPGC",
    status: "Completed",
  },
  {
    slug: "modbot",
    title: "Modbot",
    image: "/img/projects/modbot.jpeg",
    teamLeads: "Prathmesh Thorwe",
    description: "Modular robots with individual modules that can link together to form reconfigurable structures for various applications.",
    github: "https://github.com/rmvanarse/modbot2",
    status: "Completed",
  },
  {
    slug: "swarmbots",
    title: "Swarmbots",
    image: "/img/projects/swarmbots.png",
    teamLeads: "Rishikesh Vanarse",
    description: "A decentralized swarm of autonomous mobile robots performing tasks through collective decision-making algorithms without direct communication.",
    github: "https://github.com/rmvanarse/swarm_tasks",
    status: "Completed",
  },
  {
    slug: "sketcher",
    title: "Sketcher",
    image: "/img/projects/sketcher.jpeg",
    teamLeads: "",
    description: "A full-scale polargraph prototype displayed at Quark 2020, capable of rendering images into multiple artistic forms on paper.",
    github: "https://github.com/ERC-BPGC/Sketcher",
    status: "Completed",
  },
  {
    slug: "led-hexapad",
    title: "LED Hexapad",
    image: "/img/projects/led_hexapad2.jpeg",
    teamLeads: "",
    description: "An interactive MIDI controller with six touch-sensitive pads and NeoPixel LEDs, displayed at Quark 2020.",
    github: "https://github.com/ERC-BPGC/LED-Octapad",
    status: "Completed",
  },
  {
    slug: "led-globe",
    title: "LED Globe",
    image: "/img/projects/led_globe.jpeg",
    teamLeads: "Mohit Gupta",
    description: "The flagship display project from ERC for Quark 2019, featuring synchronized LEDs creating image illusions through rotation.",
    github: "",
    status: "Completed",
  },
  {
    slug: "ball-drone",
    title: "Ball-Drone",
    image: "/img/projects/ball-drone.png",
    teamLeads: "Cheriyan Homey",
    description: "A 'uni-rotor' VTOL drone maneuvered using four control surfaces, capable of performing quadcopter tasks with less power.",
    github: "",
    status: "Completed",
  },
  {
    slug: "klann",
    title: "Klann",
    image: "/img/projects/klann.jpeg",
    teamLeads: "",
    description: "An eight-legged walking bot based on the Klann linkage, displayed at Quark 2020, designed to simulate animal gait.",
    github: "",
    status: "Completed",
  },
]

function ProjectCard({ project }: { project: typeof ongoingProjects[0] }) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <Card className="mech-panel border-2 hover:border-primary transition-all group relative h-full flex flex-col cursor-pointer">
        <MechCorner position="top-left" />
        <MechCorner position="bottom-right" />

        {/* Project Image */}
        <div className="aspect-video bg-muted relative overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2">
            <Badge variant={project.status === "Ongoing" ? "secondary" : "default"} className="font-mono">
              {project.status}
            </Badge>
          </div>
        </div>

        <CardHeader className="flex-grow">
          <CardTitle className="font-mono group-hover:text-primary transition-colors text-xl">
            {project.title}
          </CardTitle>
          {project.teamLeads && (
            <p className="text-sm text-muted-foreground mt-2">
              <strong>Team Leads:</strong> {project.teamLeads}
            </p>
          )}
          <CardDescription className="mt-4">{project.description}</CardDescription>
        </CardHeader>

        <CardContent className="mt-auto">
          <Button variant="outline" size="sm" className="w-full sketch-button">
            View Details
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  )
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-block mb-4">
            <div className="caution-stripes h-2 w-24 opacity-60" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Explore the innovative projects built by our talented team members. From autonomous robots to smart systems,
            we're pushing the boundaries of technology.
          </p>
        </div>

        {/* Ongoing Projects */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center font-mono">Ongoing Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ongoingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        {/* Completed Projects */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center font-mono">Completed Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
