"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const aboutLinks = [
    { name: "Our Beliefs", href: "/about/beliefs" },
    { name: "Mission & Vision", href: "/about/mission" },
    { name: "Church History", href: "/about/history" },
    { name: "Church Structure", href: "/about/structure" },
    { name: "Leadership", href: "/about/leadership" },
    { name: "Statement of Faith", href: "/about/statement-of-faith" },
  ]

  const ministryLinks = [
    { name: "Youth Ministry", href: "/ministries/youth" },
    { name: "Women Ministry", href: "/ministries/women" },
    { name: "Men Ministry (PEMEM)", href: "/ministries/men" },
    { name: "Children Ministry", href: "/ministries/children" },
    { name: "Evangelism", href: "/ministries/evangelism" },
    { name: "Music Ministry", href: "/ministries/music" },
    { name: "Ushering Ministry", href: "/ministries/ushering" },
  ]

  return (
    <header className="bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <img src="/images/cop-image.png" alt="Church Logo" className="h-10 w-10" />
            <div className="hidden sm:block">
              <div className="text-base font-medium text-foreground">Church of Pentecost</div>
              <div className="text-sm text-muted-foreground">Living Faith Assembly</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`nav-link ${isActive("/") ? "text-primary" : ""}`}>
              Home
            </Link>

            <div className="relative group">
              <button className="nav-link flex items-center space-x-1 group-hover:text-primary">
                <span>About</span>
                <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {aboutLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block px-4 py-2.5 text-sm hover:bg-muted hover:text-primary transition-colors ${
                      isActive(link.href) ? "text-primary bg-muted" : "text-foreground/70"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative group">
              <button className="nav-link flex items-center space-x-1 group-hover:text-primary">
                <span>Ministries</span>
                <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {ministryLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block px-4 py-2.5 text-sm hover:bg-muted hover:text-primary transition-colors ${
                      isActive(link.href) ? "text-primary bg-muted" : "text-foreground/70"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/gallery" className={`nav-link ${isActive("/gallery") ? "text-primary" : ""}`}>
              Gallery
            </Link>
            <Link href="/contact" className={`nav-link ${isActive("/contact") ? "text-primary" : ""}`}>
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-foreground hover:text-primary">
              {mobileMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="space-y-1">
              <Link href="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>

              {/* Mobile About Links */}
              <div className="px-4 py-2">
                <div className="font-medium text-foreground mb-2 text-sm">About</div>
                <div className="pl-4 space-y-1">
                  {aboutLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`block py-2 text-sm hover:text-primary transition-colors ${
                        isActive(link.href) ? "text-primary" : "text-foreground/70"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Ministry Links */}
              <div className="px-4 py-2">
                <div className="font-medium text-foreground mb-2 text-sm">Ministries</div>
                <div className="pl-4 space-y-1">
                  {ministryLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`block py-2 text-sm hover:text-primary transition-colors ${
                        isActive(link.href) ? "text-primary" : "text-foreground/70"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/gallery" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Gallery
              </Link>
              <Link href="/contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
