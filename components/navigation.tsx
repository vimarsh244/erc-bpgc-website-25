"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/news", label: "News" },
  { href: "/outreach", label: "Outreach" },
  { href: "/mini-projects", label: "Mini Projects" },
]

export function Navigation() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo with mech styling */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-primary/20 blur-sm group-hover:bg-primary/30 transition-colors" />
              <div className="relative mech-panel px-3 py-2 bg-card">
                <span className="font-mono text-lg font-bold text-primary">ERC</span>
              </div>
            </div>
            <span className="hidden sm:block font-bold text-foreground">Electronics & Robotics Club</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 font-mono text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
                {pathname === item.href && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sketch-button"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-border py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-2 font-mono text-sm font-medium transition-colors hover:text-primary hover:bg-muted",
                  pathname === item.href ? "text-primary bg-muted" : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Decorative rivets */}
      <div className="absolute top-2 left-4 w-2 h-2 rounded-full bg-muted-foreground border border-border" />
      <div className="absolute top-2 right-4 w-2 h-2 rounded-full bg-muted-foreground border border-border" />
    </nav>
  )
}
