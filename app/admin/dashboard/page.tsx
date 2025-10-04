"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  UsersIcon,
  EnvelopeIcon,
  CalendarIcon,
  ChartBarIcon,
  ArrowRightOnRectangleIcon,
  BellIcon,
  CurrencyDollarIcon,
  ClockIcon,
} from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

interface DashboardStats {
  totalMembers: number
  pendingRequests: number
  upcomingEvents: number
  newsletterSubscribers: number
}

interface ActivityLog {
  id: string
  admin_email: string
  action_type: string
  entity_type: string
  entity_name: string
  created_at: string
}

export default function AdminDashboard() {
  const { user, logout, isAdmin } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats>({
    totalMembers: 0,
    pendingRequests: 0,
    upcomingEvents: 0,
    newsletterSubscribers: 0,
  })
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push("/admin")
      return
    }

    fetchDashboardData()
  }, [user, isAdmin, router])

  const fetchDashboardData = async () => {
    try {
      const { count: membersCount } = await supabase.from("members").select("*", { count: "exact", head: true })

      const { count: requestsCount } = await supabase
        .from("requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending")

      const { count: subscribersCount } = await supabase
        .from("newsletter_subscriptions")
        .select("*", { count: "exact", head: true })
        .eq("status", "active")

      const { count: eventsCount } = await supabase
        .from("events")
        .select("*", { count: "exact", head: true })
        .gte("event_date", new Date().toISOString())
        .eq("is_active", true)

      const { data: logs } = await supabase
        .from("activity_log")
        .select("id, admin_email, action_type, entity_type, entity_name, created_at")
        .order("created_at", { ascending: false })
        .limit(10)

      setStats({
        totalMembers: membersCount || 0,
        pendingRequests: requestsCount || 0,
        upcomingEvents: eventsCount || 0,
        newsletterSubscribers: subscribersCount || 0,
      })

      setActivityLogs(logs || [])
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast.error("Error loading dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      toast.success("Logged out successfully")
      router.push("/admin")
    } catch (error) {
      toast.error("Error logging out")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const quickActions = [
    {
      name: "View Members",
      href: "/admin/members",
      icon: UsersIcon,
      color: "bg-blue-500",
      description: "Manage church members",
    },
    {
      name: "Register Member",
      href: "/admin/members/register",
      icon: UsersIcon,
      color: "bg-green-500",
      description: "Add new member",
    },
    {
      name: "Manage Gallery",
      href: "/admin/gallery",
      icon: EnvelopeIcon,
      color: "bg-yellow-500",
      description: "Upload and manage gallery images",
    },
    {
      name: "Content Management",
      href: "/admin/content",
      icon: CalendarIcon,
      color: "bg-purple-500",
      description: "Manage website content",
    },
    {
      name: "Manage Leadership",
      href: "/admin/leadership",
      icon: UsersIcon,
      color: "bg-red-500",
      description: "Manage church leadership",
    },
    {
      name: "Manage Pledges",
      href: "/admin/pledges",
      icon: CurrencyDollarIcon,
      color: "bg-indigo-500",
      description: "Track member pledges and payments",
    },
    {
      name: "Manage Events",
      href: "/admin/events",
      icon: CalendarIcon,
      color: "bg-teal-500",
      description: "Create and manage upcoming events",
    },
  ]

  const statCards = [
    {
      name: "Total Members",
      value: stats.totalMembers,
      icon: UsersIcon,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      name: "Pending Requests",
      value: stats.pendingRequests,
      icon: EnvelopeIcon,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      name: "Upcoming Events",
      value: stats.upcomingEvents,
      icon: CalendarIcon,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      name: "Newsletter Subscribers",
      value: stats.newsletterSubscribers,
      icon: BellIcon,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  ]

  const formatActionType = (action: string) => {
    const actions: Record<string, string> = {
      create: "Created",
      update: "Updated",
      delete: "Deleted",
    }
    return actions[action] || action
  }

  const formatEntityType = (entity: string) => {
    const entities: Record<string, string> = {
      leadership: "Leadership",
      ministry_cards: "Ministry Card",
      header_slides: "Header Slide",
      gallery_images: "Gallery Image",
      events: "Event",
    }
    return entities[entity] || entity
  }

  const getActionColor = (action: string) => {
    const colors: Record<string, string> = {
      create: "text-green-600 bg-green-100",
      update: "text-blue-600 bg-blue-100",
      delete: "text-red-600 bg-red-100",
    }
    return colors[action] || "text-gray-600 bg-gray-100"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <img src="/images/cop-image.png" alt="Church Logo" className="h-10 w-10" />
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Church of Pentecost - Living Faith Assembly</p>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back, {user?.email}</h2>
          <p className="text-gray-600">Here's what's happening with your church today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-800">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {quickActions.map((action) => (
                <Link
                  key={action.name}
                  href={action.href}
                  className="flex items-center p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all"
                >
                  <div className={`p-2 rounded-lg ${action.color} text-white`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="font-medium text-gray-800">{action.name}</p>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                  <ChartBarIcon className="h-5 w-5 text-gray-400" />
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Changes */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Changes</h3>
            <div className="space-y-3">
              {activityLogs.length > 0 ? (
                activityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className={`p-2 rounded-full ${getActionColor(log.action_type)}`}>
                      <ClockIcon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800">
                        {formatActionType(log.action_type)} {formatEntityType(log.entity_type)}
                      </p>
                      <p className="text-sm text-gray-600 truncate">{log.entity_name}</p>
                      <div className="flex items-center mt-1 text-xs text-gray-500">
                        <span>by {log.admin_email}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(log.created_at).toLocaleDateString()}</span>
                        <span className="mx-1">at</span>
                        <span>
                          {new Date(log.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
