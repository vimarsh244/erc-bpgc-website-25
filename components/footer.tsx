"use client"

import Link from "next/link"
import Image from "next/image"
import { Github, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react"

const footerLinks = {
  about: [
    { href: "/about", label: "About Us" },
    { href: "/team", label: "Our Team" },
    { href: "/news", label: "News & Events" },
    { href: "/outreach", label: "Outreach" },
  ],
  projects: [
    { href: "/projects", label: "All Projects" },
    { href: "/mini-projects", label: "Mini Projects" },
  ],
  social: [
    { href: "https://github.com/erc-bpgc", label: "GitHub", icon: Github },
    { href: "https://www.instagram.com/erc_bitsgoa/", label: "Instagram", icon: Instagram },
    { href: "https://www.linkedin.com/company/erc-bits-goa/", label: "LinkedIn", icon: Linkedin },
  ],
}

export function Footer() {
  return (
    <footer className="border-t-2 border-border bg-card/50 backdrop-blur">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Image
                  src="/img/misc/logo.png"
                  alt="ERC Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-mono text-xl font-bold text-primary block">ERC</span>
                <span className="text-xs text-muted-foreground">Electronics & Robotics Club</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">
              Innovating and building at BITS Pilani, Goa Campus. Join us in exploring the world of electronics and robotics.
            </p>
          </div>

          {/* About Links */}
          <div className="space-y-4">
            <h3 className="font-mono font-semibold text-foreground">About</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Links */}
          <div className="space-y-4">
            <h3 className="font-mono font-semibold text-foreground">Projects</h3>
            <ul className="space-y-2">
              {footerLinks.projects.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="font-mono font-semibold text-foreground">Connect</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>BITS Pilani, K K Birla Goa Campus</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:erc@goa.bits-pilani.ac.in" className="hover:text-primary transition-colors">
                  erc@goa.bits-pilani.ac.in
                </a>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {footerLinks.social.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-9 h-9 rounded-md border-2 border-border bg-background hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors"
                    aria-label={link.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} Electronics & Robotics Club, BITS Goa. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative rivets */}
      <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-muted-foreground border border-border" />
      <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-muted-foreground border border-border" />
    </footer>
  )
}
