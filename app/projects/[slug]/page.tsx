import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MechCorner } from "@/components/mech-corner"

// project data with full descriptions from old website
const projectsData: Record<string, any> = {
  "spiderbot": {
    title: "SpiderBot",
    image: "/img/projects/spiderbot.jpg",
    images: ["/img/projects/spiderbot.jpg"],
    teamLeads: ["Garv Gupta", "Adarsh Gopalakrishnan", "Akshat Tubki"],
    status: "Ongoing",
    github: "https://github.com/ERC-BPGC/SpiderBot",
    description: "A six-legged round body Hexapod designed to study and develop walking gaits, trajectories and controllers for traversing any terrain.",
    longDescription: `Project SpiderBot aims to develop a six-legged round body Hexapod. Hexapods are a very versatile legged option since they provide more passive stability during locomotion as compared to a quadruped. They also benefit from a lower impact on the terrain and have greater mobility in surroundings.

The major goal of this project is to study and develop walking gaits, trajectories and controllers for the robot to traverse any kind of terrain in an optimum manner. This will also include creating a more robust and reliable design for a hexapod.`,
  },
  "vulcan": {
    title: "Vulcan",
    image: "/img/projects/vulcan.jpeg",
    images: ["/img/projects/vulcan.jpeg"],
    teamLeads: ["Parth Shah", "Ritwik Sharma", "Sharvil Potdar"],
    status: "Ongoing",
    github: "https://github.com/ERC-BPGC/project-vulcan",
    description: "A humanoid head being built to replicate human-like features such as blinking, eye contact, and mouth movement while speaking.",
    longDescription: `Fully humanoid robots that can replicate humans is quite an advanced research topic in the field of robotics. Vulcan is a humanoid head, being built with the aim of replicating human-like features such as blinking, making eye contact with the person speaking and mouth movement while "speaking". The project covers multiple technologies ranging from openCV to natural language processing methods to achieve this. Since buidling a full humanoid is quite complex and expensive, this will serve as a great launchpad for those that want to work with humanoid robots in the future.`,
  },
  "snakebot": {
    title: "SnakeBot",
    image: "/img/projects/SnakeBot_v1.jpeg",
    images: ["/img/projects/SnakeBot_v1.jpeg"],
    teamLeads: ["Harsh Jain", "Hritik Joglekar"],
    status: "Ongoing",
    github: "https://github.com/ERC-BPGC/SnakeBot",
    description: "A modular, wheel-less robot with universal joints giving 2 DOF at each joint, designed to implement various snake-like motions.",
    longDescription: `Snakebot is a modular, wheel-less robot having universal joints giving a 2 DOF at each joint. The motion is carried out with the help of servos using metallic strings. As of now, we have designed a CAD model. Initially, we will be focusing on straight motion and moving it in the 2D plane. This robot represents a new advancement in the field of robotics. The long-term goal of our project is to implement various snake-like motions such as serpentine, sidewinding, etc., and to enhance friction control of the robot across various terrains.`,
  },
  "quadruped": {
    title: "Quadruped",
    image: "/img/projects/Quadruped_placeholder.png",
    images: ["/img/projects/Quadruped_placeholder.png"],
    teamLeads: ["Ritwik Sharma", "Snigdha Semwal"],
    status: "Ongoing",
    github: "https://github.com/ERC-BPGC/quadruped",
    description: "Designing and Building a 12 DoF Quadruped from scratch.",
    longDescription: `Designing and Building a 12 DoF Quadruped from scratch.`,
  },
  "drone-automation": {
    title: "Drone Automation",
    image: "/img/projects/DroneAuto_Placeholder.png",
    images: ["/img/projects/DroneAuto_Placeholder.png"],
    teamLeads: ["Nayan Gogari"],
    status: "Ongoing",
    github: "https://github.com/ERC-BPGC/",
    description: "Making an Autonomous Drone with a goal to catch a moving obstacle like a tennis ball.",
    longDescription: `Making an Autonomous Drone with a goal to catch a moving obstacle like a tennis ball.`,
  },
  "robotic-arm-v2": {
    title: "Robotic Arm v2",
    image: "/img/projects/RoboticArm_v2_placeholder_moveo.jpg",
    images: ["/img/projects/RoboticArm_v2_placeholder_moveo.jpg"],
    teamLeads: ["Ayush Tiwari", "Ansh Parmeshwar"],
    status: "Ongoing",
    github: "https://github.com/ERC-BPGC/RoboticArm",
    description: "Building v2 for Robotic Arm Project with 6 degrees of freedom.",
    longDescription: `Building v2 for Robotic Arm Project with 6 degrees of freedom.`,
  },
  "robotic-arm": {
    title: "Robotic Arm (3 DoF)",
    image: "/img/projects/romanov.jpeg",
    images: ["/img/projects/romanov.jpeg"],
    teamLeads: ["Ninaad Kotasthane"],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/RoboticArm",
    description: "A robust robotic arm with 5 DOF, forward and inverse kinematic control, capable of autonomous operation, object detection, and playing chess.",
    longDescription: `This project aims to design and manufacture a robust robotic arm integrated with a reliable perception and control system that will enable it to perform simple as well as intelligent tasks with high precision and repeatability.

The immediate aim of the project is to design and assemble a five-degree of freedom (DOF) robotic arm with forwarding and inverse kinematic control. Along with the capability of autonomous operation and object detection, which as a whole allows it to perform pick and place operations on objects within the workspace, including playing chess against human players.`,
  },
  "air-hockey": {
    title: "Air Hockey",
    image: "/img/projects/AirHockey.png",
    images: ["/img/projects/AirHockey.png"],
    teamLeads: ["Ritwik Sharma"],
    status: "Completed",
    github: "https://github.com/Maker-Rat/Air_Hockey_RL",
    description: "An interactive demonstration for Quark '24 featuring a Neural Network agent trained using imitation learning to play air hockey.",
    longDescription: `The idea for this project came up as a fun interactive demonstration for Quark '24. We were able to somewhat implement a Neural Network agent trained using imitation learning techniques. The expert for this approach was the computer of a mobile based air hockey game. Data was extracted from a half-hour long video playthrough of the game through computer vision techniques. The agent was trained using a DNN in keras. This was then deployed on hardware built completely in-house which used a stepper motor actuated gantry to actuate the paddle and a single camera to gather relevant information.`,
  },
  "carborone": {
    title: "Carborone",
    image: "/img/projects/carborone.jpeg",
    images: ["/img/projects/carborone.jpeg"],
    teamLeads: ["Vinay Sabarad"],
    status: "Completed",
    github: "https://github.com/4825vinay/Project-Carborone",
    description: "An autonomous drone car that can analyze the environment using OpenCV and decide whether to move on ground or fly to avoid obstacles.",
    longDescription: `This project aims to Create a model of Autonomous drone car. Which can analyse the environment and take decisions using OpenCV and decide whether to move on the ground or fly to avoid an obstacle and decide its own trajectory. It's main aim is to improve the applications of a car on the ground so that it could travel to even the most difficult places than it would be possible for a normal car. We also aim to have a power efficient version of drone car that can fly for longer durations and make it more accessible by safely going to different locations.`,
  },
  "swarmbots-2": {
    title: "SwarmBots 2.0",
    image: "/img/projects/swarm_bots_2.jpg",
    images: ["/img/projects/swarm_bots_2.jpg"],
    teamLeads: ["Arjun Puthli"],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/swarm_bots",
    description: "A swarm of autonomous mobile robots implementing collective decision-making algorithms for coordinated behavior.",
    longDescription: `Swarm robotics is an approach to the coordinated behaviour of multi-robot systems. A swarm robotic system comprises a group of simple robots equipped with basic algorithms, sensors, and actuators. However, these bots are collectively able to carry out complex tasks.

The project aims to build a swarm of autonomous mobile robots and implement various 'collective decision-making' algorithms on this swarm. The project will serve as a platform for various swarm-robotics-related applications in the future. It is intended to also explore and eventually implement multi-agent learning based methods, inspired by classical swarm algorithms.`,
  },
  "trotbot": {
    title: "Trotbot",
    image: "/img/projects/trotbot.jpeg",
    images: ["/img/projects/trotbot.jpeg"],
    teamLeads: ["Vishnu Rajgopal", "Shantanu Deshmukh"],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/Trotbot",
    description: "A multipurpose omni-directional robot designed to serve autonomously in indoor environments for package delivery and surveillance.",
    longDescription: `Trotbot is a multipurpose omni-directional robot, designed to serve autonomously in indoor/semi-indoor environments. It can be used to deliver packages from one location to another in offices, construction sites, buildings etc.

It can also be teleoperated to nearby locations using the camera feed for surveillance and mapping. The robot will be able to autonomously navigate around obstacles and reach waypoints set in and around the environment with the use of onboard sensors and be able to detect it's location. Currently, we are looking at visual inertial odometry for robust localization in indoor environments.`,
  },
  "acoustic-camera": {
    title: "Acoustic Camera",
    image: "/img/projects/acoustic_camera.jpg",
    images: ["/img/projects/acoustic_camera.jpg"],
    teamLeads: ["Tanay Patni", "Sahil Shingote"],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/echoslam_ROS",
    description: "A low-cost acoustic camera using multiple microphones and signal processing to locate sound sources for noise reduction applications.",
    longDescription: `An acoustic camera is an imaging device used to locate sound sources. It uses multiple microphones and advanced acoustic signal processing algorithms to accomplish this task. Our goal is to create a low-cost acoustic camera that could be used in applications such as noise reduction in machinery and aerodynamic surfaces`,
  },
  "gennav": {
    title: "GenNav",
    image: "/img/projects/gennav.png",
    images: ["/img/projects/gennav.png"],
    teamLeads: ["Atharv Sonwane"],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/gennav",
    description: "A general purpose Python library for path planning in robotics with algorithms, motion controllers, and optimization utilities.",
    longDescription: `Gennav aims to create a general purpose python library that can be used for path planning in various robotics settings. It will have a collection of path planning algorithms, motion controllers along with various utilities to handle different methods of path optimisation, environment representation and eventually a geometry module to handle the underlying computations. Currently focused on the 2D path planning aspect of navigation.

Rather than writing a big new python file for each new path planning algorithm, we could build on already defined utilities and primitives. This would be a big help to anyone working on any robot with autonomous navigation capabilities in the future. All they would need to do is implement the robot specific code and use gennav for the planning, control and optimization heavy lifting.`,
  },
  "quadruped-bhaagwati": {
    title: "Quadruped a.k.a. Bhaagwati",
    image: "/img/projects/quadruped.png",
    images: ["/img/projects/quadruped.png"],
    teamLeads: ["Mohit Gupta"],
    status: "Completed",
    github: "https://github.com/MohitGupta007/Quadruped_BPGC",
    description: "A four-legged robot mimicking animal gaits like trot, bound, and canter with ROS integration and IMU-based stabilization.",
    longDescription: `The main objective is to mimic a four legged animal and get various gaits out of it like trot, bound, canter through open loop and closed loop methods. It will be further used as a platform for attachment of vision based system for mapping different terrains.

We have successfully deployed trotting walk on the quadruped. A ROS(Robot Operating System) package is also created. A static self-stabilizing PID controller using an IMU has been created and successfully deployed on the quadruped. Different gaits will be tested on the quadruped. A dynamic stabilizing strategy will be developed. Later, environment tracking using realsense depth camera will be developed.`,
  },
  "modbot": {
    title: "Modbot",
    image: "/img/projects/modbot.jpeg",
    images: ["/img/projects/modbot.jpeg"],
    teamLeads: ["Prathmesh Thorwe"],
    status: "Completed",
    github: "https://github.com/rmvanarse/modbot2",
    description: "Modular robots with individual modules that can link together to form reconfigurable structures for various applications.",
    longDescription: `Modular Robots are a system of individual modules capable of linking to each other to form reconfigurable structures suited for different purposes. Using this method, a single system can be used for a wide range of applications. This is useful when the task/environment of a bot is not known beforehand.

The project aimed to design, simulate and manufacture such modules with maximum DOFs possible for a highly flexible and robust system. A single module was manufactured capable of teleoperation. An Arduino Nano and an ESP32 were used to control the input to the respective motors.`,
  },
  "swarmbots": {
    title: "Swarmbots",
    image: "/img/projects/swarmbots.png",
    images: ["/img/projects/swarmbots.png"],
    teamLeads: ["Rishikesh Vanarse"],
    status: "Completed",
    github: "https://github.com/rmvanarse/swarm_tasks",
    description: "A decentralized swarm of autonomous mobile robots performing tasks through collective decision-making algorithms without direct communication.",
    longDescription: `Swarm robotics is an approach to coordinate multiple robots as a system, which consists of large numbers of mostly simple physical robots. The project aimed at the task to automate a decentralized swarm of autonomous mobile robots to carry out different tasks. The bots do not communicate with each other, and perform tasks through 'collective decision making' algorithms.

Multiple simulations have been created to perform tasks such as line formation, circle formation, etc. Along with this evaluation metrics were attached to each task to monitor the quality.`,
  },
  "sketcher": {
    title: "Sketcher",
    image: "/img/projects/sketcher.jpeg",
    images: ["/img/projects/sketcher.jpeg"],
    teamLeads: [],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/Sketcher",
    description: "A full-scale polargraph prototype displayed at Quark 2020, capable of rendering images into multiple artistic forms on paper.",
    longDescription: `Sketcher was one of the display projects displayed in Quark 2020 by the ERC. It is basically a full-scale prototype of a polargraph-a fully automated drawing machine capable of rendering one image into multiple artistic forms on paper. It supports multiple drawing styles such as stipples, travelling salesperson, D2S etc.`,
  },
  "led-hexapad": {
    title: "LED Hexapad",
    image: "/img/projects/led_hexapad2.jpeg",
    images: ["/img/projects/led_hexapad2.jpeg"],
    teamLeads: [],
    status: "Completed",
    github: "https://github.com/ERC-BPGC/LED-Octapad",
    description: "An interactive MIDI controller with six touch-sensitive pads and NeoPixel LEDs, displayed at Quark 2020.",
    longDescription: `The LED Hexapad was an interactive display piece for Quark 2020. At its heart it is a MIDI controller with six touch sensitive pads, that can trigger a wide range of virtual instruments on a computer. In addition to this, each hexagonally shaped pad is illuminated by NeoPixel LEDs which show dynamic animations that react to human touch.`,
  },
  "led-globe": {
    title: "LED Globe",
    image: "/img/projects/led_globe.jpeg",
    images: ["/img/projects/led_globe.jpeg"],
    teamLeads: ["Mohit Gupta"],
    status: "Completed",
    github: "",
    description: "The flagship display project from ERC for Quark 2019, featuring synchronized LEDs creating image illusions through rotation.",
    longDescription: `LED Globe was the flagship display project from ERC for Quark 2019, the technical fest of BITS-Goa. The globe consisted of two 75 cm radius acrylic semicircular discs having LEDs along the perimeter of one of them. This setup was mounted vertically on an aluminium frame. The setup would be rotated using a high torque motor. The synchronised firing of LEDs created the illusion of an image.

The programming that was involved allowed one to take any image from the internet, divide it into a number of segments which the code could recognize and thus program the LEDs in that manner.`,
  },
  "ball-drone": {
    title: "Ball-Drone",
    image: "/img/projects/ball-drone.png",
    images: ["/img/projects/ball-drone.png"],
    teamLeads: ["Cheriyan Homey"],
    status: "Completed",
    github: "",
    description: "A 'uni-rotor' VTOL drone maneuvered using four control surfaces, capable of performing quadcopter tasks with less power.",
    longDescription: `Ball drone is a 'uni-rotor' VTOL drone that is maneuvered using four control surfaces. The drone is capable of performing all the tasks done by a conventional quadcopter using less power. The spherical shell also helps in protecting the inner hardware and rotating propeller from any immediate threat. The spherical shell will be 3D printed and the flight controller will be made with an ESP32 microcontroller and a MPU 9250. A CAD model and a simulator of the drone on Simscape multibody is made.`,
  },
  "klann": {
    title: "Klann",
    image: "/img/projects/klann.jpeg",
    images: ["/img/projects/klann.jpeg"],
    teamLeads: [],
    status: "Completed",
    github: "",
    description: "An eight-legged walking bot based on the Klann linkage, displayed at Quark 2020, designed to simulate animal gait.",
    longDescription: `Klann was one of the display projects displayed in Quark 2020 by the ERC. The eight-legged walking bot was based on the Klann linkage, a planar mechanism designed to simulate the gait of a legged animal and function as a wheel replacement.`,
  },
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData[slug]

  if (!project) {
    notFound()
  }

  // parse team leads string into array if needed
  const teamMembers = Array.isArray(project.teamLeads) 
    ? project.teamLeads 
    : project.teamLeads 
      ? project.teamLeads.split(" | ").filter(Boolean)
      : []

  // get images array, default to single image if not provided
  const images = project.images || [project.image]

  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 group"
        >
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant={project.status === "Completed" ? "default" : "secondary"} className="font-mono">
              {project.status}
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">{project.description}</p>
        </div>

        {/* Project Images - support multiple images */}
        <div className="mb-12 space-y-4">
          {images.length === 1 ? (
            // single image
            <div className="relative mech-panel border-2">
              <MechCorner position="top-left" />
              <MechCorner position="top-right" />
              <MechCorner position="bottom-left" />
              <MechCorner position="bottom-right" />
              <div className="aspect-video bg-muted overflow-hidden relative">
                <Image
                  src={images[0]}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ) : (
            // multiple images - grid layout
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {images.map((img: string, index: number) => (
                <div key={index} className="relative mech-panel border-2">
                  <MechCorner position="top-left" />
                  <MechCorner position="top-right" />
                  <MechCorner position="bottom-left" />
                  <MechCorner position="bottom-right" />
                  <div className="aspect-video bg-muted overflow-hidden relative">
                    <Image
                      src={img}
                      alt={`${project.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card className="mech-panel border-2 relative">
              <MechCorner position="top-left" />
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4 font-mono">About This Project</h2>
                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  {project.longDescription.split("\n\n").map((paragraph: string, index: number) => (
                    <p key={index} className="text-muted-foreground mb-4">
                      {paragraph.trim()}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Team */}
            {teamMembers.length > 0 && (
              <Card className="mech-panel border-2 relative">
                <MechCorner position="bottom-left" />
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4 font-mono">Team Leads</h3>
                  <div className="space-y-3">
                    {teamMembers.map((member: string, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-mono font-bold text-primary">
                          {member
                            .split(" ")
                            .map((n: string) => n[0])
                            .join("")}
                        </div>
                        <span className="text-sm">{member}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Links */}
            <Card className="mech-panel border-2 relative">
              <MechCorner position="top-left" />
              <CardContent className="pt-6 space-y-3">
                {project.github && (
                  <Button variant="outline" className="w-full sketch-button justify-start bg-transparent" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View on GitHub
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
