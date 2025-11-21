"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MechCorner } from "@/components/mech-corner"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ExternalLink } from "lucide-react"

export default function OutreachPage() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-block mb-4">
            <div className="caution-stripes h-2 w-24 opacity-60" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Outreach</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Past community programs and resources from ERC.
          </p>
        </div>

        {/* Outreach Content */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {/* CTE Courses */}
            <AccordionItem value="cte-courses" className="mech-panel border-2 rounded-lg px-4">
              <AccordionTrigger className="text-xl font-mono hover:no-underline">
                CTE Courses
              </AccordionTrigger>
              <AccordionContent className="space-y-6 pt-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Introduction to Robotics{" "}
                    <a
                      href="https://bpgc-cte.org/course/6234cc6f6dd20f53f635ff20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">Jan 2022 - May 2022</p>
                  <p className="text-muted-foreground">
                    The course is aimed at giving a kickstart to everyone who are interested in the field Robotics. The
                    course will help you to get an idea about different aspects of robotics and also the new
                    advancements in it. Topics covered include Arduino , PCB and ICs, Kinematics, Control Theory, Matlab
                    & Simulink, Introduction to ROS amongst other things.
                  </p>
                </div>
                <hr />
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Robotics: Control and Automation{" "}
                    <a
                      href="https://github.com/ERC-BPGC/cte-archive/tree/master/Sem2_19-20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">Jan 2020 - May 2020</p>
                  <p className="text-muted-foreground">
                    This course provides detial insight into automation and control aspects involved in Robotics.The
                    content of the course includes ROS basics, ROS Simulations, MoveIT, Autonomous navigation and
                    OpenCV.
                  </p>
                </div>
                <hr />
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Introduction to Robotics{" "}
                    <a
                      href="https://github.com/ERC-BPGC/cte-archive/tree/master/Sem1_19-20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">September 2019 - December 2019</p>
                  <p className="text-muted-foreground">
                    This course is to provide a basic idea about the field of Robotics and different areas involved in it.
                    The content of the course includes Mechanical aspects in Robotics, Arduino programming and sensor,
                    Python, Intro to ROS, etc.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* QSTP */}
            <AccordionItem value="qstp" className="mech-panel border-2 rounded-lg px-4">
              <AccordionTrigger className="text-xl font-mono hover:no-underline">QSTP</AccordionTrigger>
              <AccordionContent className="space-y-6 pt-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Introducion to Mechatronics{" "}
                    <a
                      href="https://github.com/abhidxt299/QSTP-Introduction-to-Mechatronics"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">Summer 2020</p>
                  <p className="text-muted-foreground">
                    Mechatronics is a multidisciplinary field, encompassing Electronics, Robotics and Computer and
                    Control Syetem engineering.This course is to familiarise people with fundamentals and concepts
                    related to basic mechatronic devices. The content of the course includes Arduino programming and
                    Sensors, CAD designing and Matlab and Simulink.
                  </p>
                </div>
                <hr />
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Robotics Automation using ROS{" "}
                    <a
                      href="https://github.com/adbidwai/QSTP-Robotics_Automation_using_ROS"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">Summer 2020</p>
                  <p className="text-muted-foreground">
                    Automation and Control in Robotics is a fast growing field with exciting innovations coming out with
                    a rapid pace. This course aims to familiarise you with the basic tools and techniques that are at the
                    core of such developments. The content of the course includes basics of Python, ROS, Gazebo
                    Simulatons, Path Planning and writing a Controller.
                  </p>
                </div>
                <hr />
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Introduction to ROS{" "}
                    <a
                      href="https://github.com/hardesh/QSTP-Introduction_to_ROS"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">Summer 2019</p>
                  <p className="text-muted-foreground">
                    This project based course was aimed at teaching basic usage and application of ROS
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* CTE TechWeekend */}
            <AccordionItem value="techweekend" className="mech-panel border-2 rounded-lg px-4">
              <AccordionTrigger className="text-xl font-mono hover:no-underline">
                CTE TechWeekend
              </AccordionTrigger>
              <AccordionContent className="space-y-6 pt-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Arduino Open{" "}
                    <a
                      href="https://docs.google.com/document/d/11ibC6AY-H74LxYIZp_dsr382BzlJZOYZn-xT3KxNYtI/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">30th March 2022</p>
                  <p className="text-muted-foreground">
                    ERC in collaboration with CTE, announces Arduino Open. Its amazing that how you can process
                    something as functional as robotic arm and something as trivial as blinking an LED with a
                    single-board. With Arduino the only limit is your imagination. Solve the questions given in the
                    problem statement within the stipualted time to win exciting prizes.
                  </p>
                </div>
                <hr />
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    Robotics Hackathon{" "}
                    <a
                      href="https://github.com/ERC-BPGC/Robotics_Hackathon"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline"
                    >
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">3rd October 2020 - 10th October 2020</p>
                  <p className="text-muted-foreground">
                    ERC in Collaboration with CTE brings you - the Intelligent Robotics Hackathon. The task will
                    challenge you to code up a robot that can display intelligent behavior. We hope the task will bring
                    out the best of your technical and logical thinking abilities.
                  </p>
                </div>
                <hr />
                <div>
                  <h3 className="text-lg font-bold mb-2">Tech Talk</h3>
                  <p className="text-sm text-muted-foreground mb-2">3rd October 2020</p>
                  <p className="text-muted-foreground">
                    In the Tech Talk by Mihir Kulkarni is he talked about Ignition, the new up and coming powerful open
                    source simulator set to take over the robotics world. He is currently pursuing his PhD from
                    University of Nevada, Reno and recently did extensive work with Ignition during his GSOC
                    internship.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Mini Projects */}
            <AccordionItem value="mini-projects" className="mech-panel border-2 rounded-lg px-4">
              <AccordionTrigger className="text-xl font-mono hover:no-underline">Mini Projects</AccordionTrigger>
              <AccordionContent className="space-y-6 pt-4">
                <div>
                  <p className="text-muted-foreground mb-4">
                    The best way to learn is to get your hands dirty. Keeping this in mind, we have prepared a set of
                    mini-projects for you to dive into the field of robotics. Together, the projects cover a wide variety
                    of fields so that there is something to try, no matter what your area of interest.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    The projects are designed to be completed in 5-6 weeks in small teams. Each project has been allotted
                    ERC members as mentors. Every week, you will be given resources to learn about and practice a concept
                    required to complete the project. The mentors will be there to solve your doubts and help you
                    troubleshoot. They will also hold weekly meetings to take project updates and help out with any
                    problems.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    <strong>Mini project registrations are now closed.</strong>
                  </p>
                  <p className="text-muted-foreground">
                    However, you can still attempt any of them to get started with robotics! Read about the available
                    projects{" "}
                    <a href="/mini-projects" className="text-primary hover:underline">
                      here
                    </a>
                    . Get in touch with any of the ERC Members for more information or guidance.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </main>
  )
}

