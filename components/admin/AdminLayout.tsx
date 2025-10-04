"use client"

import type React from "react"

import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useEffect } from "react"
import {
  ArrowRightOnRectangleIcon,
  HomeIcon,
  UsersIcon,
  PhotoIcon,
  Cog6ToothIcon,
  PresentationChartBarIcon,
} from "@heroicons/react/24/outline"
import toast from "react-hot-toast"

interface AdminLayoutProps {
  children: React.ReactNode
  title: string
  subtitle?: string
  backLink?: string
  backText?: string
}

export default function AdminLayout({ children, title, subtitle, backLink, backText }: AdminLayoutProps) {
  const { user, logout, isAdmin } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push("/admin")
      return
    }
  }, [user, isAdmin, router])

  const handleLogout = async () => {
    try {
      await logout()
      toast.success("Logged out successfully")
      router.push("/admin")
    } catch (error) {
      toast.error("Error logging out")
    }
  }

  const navigationItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: HomeIcon },
    { name: "Members", href: "/admin/members", icon: UsersIcon },
    { name: "Gallery", href: "/admin/gallery", icon: PhotoIcon },
    { name: "Content", href: "/admin/content", icon: PresentationChartBarIcon },
    { name: "Settings", href: "/admin/settings", icon: Cog6ToothIcon },
  ]

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              {backLink && (
                <Link href={backLink} className="text-red-600 hover:text-red-700">
                  ← {backText || "Back"}
                </Link>
              )}
              <img src="/images/cop-image.png" alt="Church Logo" className="h-10 w-10" />
              <div>
                <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
                {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-800">
                View Website
              </Link>
              <button onClick={handleLogout} className="flex items-center space-x-2 text-red-600 hover:text-red-700">
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors"
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  )
}
