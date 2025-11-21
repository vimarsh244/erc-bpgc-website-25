import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MechCorner } from "@/components/mech-corner"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const miniProjects = [
  {
    category: "Electronics",
    projects: [
      {
        title: "Arduino Clock",
        image: "/img/mini_project/Arduino_clock.jpeg",
        link: "https://drive.google.com/file/d/1FSU2fq2QOmqb1wzqgDlDHjvPZI-c0q70/view",
        description:
          "Arduino is an open-source prototyping platform in electronics based on easy-to-use hardware and software. It is a microcontroller-based prototyping board capable of developing digital devices that can read inputs like a finger on a button, touch on a screen, light on a sensor etc. This project aims to create a clock using an Arduino in TinkerCAD, including timer and stopwatch features. During its course, you will learn how to use Arduino's hardware timers, and peripherals like LCDs, buttons, and LEDs.",
      },
    ],
  },
  {
    category: "Mechanical",
    projects: [
      {
        title: "Robotic Arm Manipulator",
        image: "/img/mini_project/robot_gripper.jpeg",
        link: "https://drive.google.com/file/d/1065VC6CQ6jnWShki7NvBUHtdGG9NHYw9/view",
        description:
          "If you think of a simple industrial robot as consisting of an arm, with an 'elbow' and a 'wrist' for motion and a 'hand' for picking things up, you're not being childish –in fact, you're thinking like a roboticist. Industrial robot 'arms', as they are called, do have elbows and wrists. At the end of the arm, robots are often fitted with what are called grippers – special devices designed to help robots handle objects in the real world. This project aims to design and create a conceptual Robot arm along with its gripper. Also, learn how to use most of the tools and features of Solidworks or Fusion360 since we will do the robot's mechanical design and assembly on Solidworks or Fusion360.",
      },
    ],
  },
  {
    category: "Automation & Control",
    projects: [
      {
        title: "Control of an Inverted Pendulum",
        image: "/img/mini_project/cart_pole.jpeg",
        link: "https://drive.google.com/file/d/10bZCdOgR-cvQy3RVWIn66G_VDXjQHkPh/view",
        description:
          "Humans can balance on two legs, walk and handle objects effortlessly, for robots, this is a challenge and has sprouted a whole field called Control Theory. It aims to develop methods to provide just the right amount of control signals based on feedback the robot gets from its environment. A robust control system is at the heart of any functional robot's execution of tasks. In this project you will learn about basic control theory and apply it to solve the classic cartpole problem. The controller you develop will be extended to different OpenAI Gym environments. To explore further, you can learn how to make models in Simulink using Simscape Multibody and use it to test various controller algorithms implemented in MATLAB.",
      },
      {
        title: "Neural Networks",
        image: "/img/mini_project/neural_net.jpg",
        link: "https://drive.google.com/drive/folders/1cEKaU9OnJ9-4MO3qfEJarRD96PxPFRFA",
        description:
          "Neural networks have revolutionized what we can do with Machine Learning. When combined with Reinforcement Learning, we get a powerful method which allows robots to learn a complex range of behaviors. In this project you'll learn the maths behind Neural Networks and build one yourself from scratch. The end goal of the project for now would be to build a classifier model and train it using data from MNIST. If time permits, you can explore further and learn the basics of Reinforcement Learning and build a program that can learn to solve a simple task purely from experience. In the end, these two can be combined to train an agent to play video games.",
      },
      {
        title: "Path Planning with Python",
        image: "/img/mini_project/path.jpg",
        link: "https://drive.google.com/file/d/1qQ2YwUOaZwZzoVqm0bSAuluVZl4oo7dm/view",
        description:
          "Path planning is something humans do effortlessly, but takes a little more effort for robots. It involves planning a path from a start to a goal in a given environment while avoiding obstacles. It is a fundamental aspect of navigation in any form, and is used extensively throughout robotics. In this project, you will learn about the maths behind different classes of algorithms used for path planning and implement them from scratch in python.",
      },
      {
        title: "Gesture Detection using OpenCV",
        image: "/img/mini_project/object_detection.jpeg",
        link: "https://drive.google.com/file/d/16nJ6F828-Iwvr5aQV2dii23txLT3CHEt/view",
        description:
          "Detection of gestures is fundamental to robot-human interaction. With the advent of Deep Learning, Computer Vision is gaining popularity in robotics for perception. This project aims to create a robust gesture detection stack to detect, recognize and if possible track the hand gesture in real time video. Gesture detection can be used to control robotic arms or cars and even for giving gesture based input to other devices like your phone or laptops. You will learn to use OpenCV for perception and also about simple control algorithms.",
      },
    ],
  },
]

export default function MiniProjectsPage() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-block mb-4">
            <div className="caution-stripes h-2 w-24 opacity-60" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Mini Projects</h1>
          <p className="text-lg text-muted-foreground text-pretty mb-4">
            The best way to learn is to get your hands dirty. Keeping this in mind, we have prepared a set of
            mini-projects for you to dive into the field of robotics. Together, the projects cover a wide variety of
            fields so that there is something to try, no matter what your area of interest.
          </p>
          <p className="text-muted-foreground mb-4">
            The projects are designed to be completed in 5-6 weeks in small teams. Each project has been allotted ERC
            members as mentors. Every week, you will be given resources to learn about and practice a concept required to
            complete the project. The mentors will be there to solve your doubts and help you troubleshoot. They will
            also hold weekly meetings to take project updates and help out with any problems.
          </p>
          <p className="text-muted-foreground">
            This will be a great opportunity not only to develop new skills but also to get to know ERC members. We
            will be looking out for those of you who show enthusiasm throughout the projects to be inducted into the
            club. And while we'll do our best to provide guidance, ultimately it will be up to you to learn and put in
            the effort to complete the project.
          </p>
        </div>

        {/* Projects by Category */}
        {miniProjects.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center font-mono">{category.category}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {category.projects.map((project, projectIndex) => (
                <Card
                  key={projectIndex}
                  className="mech-panel border-2 hover:border-primary transition-all group relative h-full flex flex-col"
                >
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
                  </div>

                  <CardHeader className="flex-grow">
                    <CardTitle className="font-mono text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="mt-4">{project.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="mt-auto">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="w-full sketch-button">
                        View Project Details
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

