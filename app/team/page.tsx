import { Github, Linkedin, Mail } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MechCorner } from "@/components/mech-corner"
import Image from "next/image"

const currentTeam = [
  {
    name: "Parth Shah",
    role: "Chief Coordinator 2024-2025",
    position: "Intern at PNT Robotics",
    image: "/img/people/2022_batch/Parth_Shah.jpeg",
    linkedin: "https://www.linkedin.com/in/parth-shah-b014771b0/",
  },
  {
    name: "Ritwik Sharma",
    role: "Sub Coordinator 2024-2025",
    position: "Intern at CSIR-CEERI, Pilani",
    image: "/img/people/2022_batch/Ritwik_Shwarma.jpeg",
    linkedin: "https://www.linkedin.com/in/ritwik-sharma-609a38268/",
  },
  {
    name: "Ajinkya Deshpande",
    role: "PR & Projects Coordinator 2024-2025",
    position: "Intern at CSIR-CEERI, Pilani",
    image: "/img/people/2022_batch/Ajinkya_Deshpande.png",
    linkedin: "https://www.linkedin.com/in/ajinkya-deshpande-6ab13b265/",
  },
  {
    name: "Vimarsh Shah",
    role: "Research Head 2024-2025",
    position: "Intern at CSIR-CEERI, Pilani",
    image: "/img/people/2022_batch/Vimarsh_Shah.jpg",
    linkedin: "https://www.linkedin.com/in/vimarshshah/",
  },
  {
    name: "Ansh Parmeshwar",
    role: "Mechanical Head 2024-2025",
    position: "Intern at Aditya Birla Group",
    image: "/img/people/2022_batch/Ansh_Parmeshwar.jpeg",
    linkedin: "https://www.linkedin.com/in/anshparmeshwar/",
  },
]

const previousTeam2023 = [
  {
    name: "Arjun Puthli",
    role: "Chief Coordinator 2023-2024",
    position: "Intern at Robotics Research Center, IIIT-H",
    image: "/img/people/arjun_puthli.jpeg",
    linkedin: "https://www.linkedin.com/in/arjun-puthli-810938189/",
  },
  {
    name: "Shantanu Deshmukh",
    role: "Sub Coordinator 2023-2024",
    position: "Intern at CSIR-CEERI, Pilani",
    image: "/img/people/shantanu_deshmukh.jpeg",
    linkedin: "https://www.linkedin.com/in/shantanu-deshmukh-819b5924a/",
  },
  {
    name: "Aditya Kurande",
    role: "Research Head 2023-2024",
    position: "Intern at Robotics Research Center, IIIT-H",
    image: "/img/people/aditya_kurande.jpg",
    linkedin: "https://www.linkedin.com/in/aditya-kurande-15a644254/",
  },
  {
    name: "Aasim Sayyed",
    role: "Mechanical Head 2023-2024",
    position: "Intern at IGCAR",
    image: "/img/people/aasim_sayyed.jpg",
    linkedin: "https://www.linkedin.com/in/aasim-sayyed-a966b423a/",
  },
  {
    name: "Ishan Gokhale",
    role: "Electronics Head 2023-2024",
    position: "Intern at Texas Instruments",
    image: "/img/people/ishan_gokhale.jpg",
    linkedin: "https://www.linkedin.com/in/ishan-gokhale-70bb92231/",
  },
]

function TeamMemberCard({ member }: { member: typeof currentTeam[0] }) {
  return (
    <Card className="mech-panel border-2 hover:border-primary transition-all group relative">
      <MechCorner position="top-left" />
      <MechCorner position="bottom-right" />

      {/* Member Image */}
      <div className="aspect-square bg-muted relative overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <CardHeader>
        <CardTitle className="font-mono text-lg">{member.name}</CardTitle>
        <div className="space-y-1">
          <p className="text-sm font-bold text-primary">{member.role}</p>
          <p className="text-xs text-muted-foreground">{member.position}</p>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex gap-2">
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
              <Button size="icon" variant="outline" className="h-8 w-8 bg-transparent">
                <Linkedin className="h-4 w-4" />
              </Button>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function TeamPage() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-block mb-4">
            <div className="caution-stripes h-2 w-24 opacity-60" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet the Family</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Meet the passionate individuals driving innovation at ERC. From seasoned leaders to enthusiastic members,
            we're all united by our love for technology.
          </p>
        </div>

        {/* Team Photo */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <Image
            src="/img/people/2022_batch/TeamERC_2024.jpeg"
            alt="ERC Team 2023-2024"
            width={1200}
            height={800}
            className="rounded-lg border-2 border-border mb-4"
          />
          <h3 className="text-xl font-bold font-mono">2023-2024</h3>
        </div>

        {/* Current Team */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center font-mono">Current Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentTeam.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>

        {/* Previous Team 2023 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center font-mono">Batch of 2021</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previousTeam2023.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="relative py-16 bg-primary/5 rounded-lg mb-20">
          <div className="absolute inset-0 blueprint-grid opacity-20 rounded-lg" />
          <div className="relative text-center max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Want to Join Our Team?</h2>
            <p className="text-muted-foreground mb-6">
              We're always looking for passionate students interested in electronics, robotics, and innovation.
              Recruitments happen at the start of each semester.
            </p>
            <Button size="lg" className="sketch-button">
              <Mail className="mr-2 h-4 w-4" />
              Get Notified
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
