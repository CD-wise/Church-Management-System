"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { SparklesIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"

interface MinistryPage {
  id: string
  ministry_slug: string
  title: string
  hero_title: string
  hero_subtitle: string
  hero_image_url: string
  mission_statement: string
  description: string
  leader_name: string
  leader_position: string
  leader_image_url: string
  leader_bio: string
  contact_info: any
  is_published: boolean
}

interface MinistryProgram {
  id: string
  program_name: string
  description: string
  schedule_time: string
  location: string
  program_order: number
  is_active: boolean
}

interface MinistryActivity {
  id: string
  activity_name: string
  description: string
  image_url: string
  activity_date: string
  activity_order: number
  is_featured: boolean
}

interface MinistryLeadership {
  id: string
  name: string
  position: string
  bio: string
  image_url: string
  contact_email: string
  leadership_order: number
  is_active: boolean
}

interface DynamicMinistryPageProps {
  ministrySlug: string
  fallbackContent?: React.ReactNode
}

export default function DynamicMinistryPage({ ministrySlug, fallbackContent }: DynamicMinistryPageProps) {
  const [ministryData, setMinistryData] = useState<MinistryPage | null>(null)
  const [programs, setPrograms] = useState<MinistryProgram[]>([])
  const [activities, setActivities] = useState<MinistryActivity[]>([])
  const [leadership, setLeadership] = useState<MinistryLeadership[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchMinistryData()
  }, [ministrySlug])

  const fetchMinistryData = async () => {
    try {
      // Fetch ministry page data
      const { data: ministryData, error: ministryError } = await supabase
        .from("ministry_pages")
        .select("*")
        .eq("ministry_slug", ministrySlug)
        .eq("is_published", true)
        .single()

      if (ministryError && ministryError.code !== "PGRST116") {
        throw ministryError
      }

      if (ministryData) {
        setMinistryData(ministryData)

        // Fetch related data
        const [programsRes, activitiesRes, leadershipRes] = await Promise.all([
          supabase
            .from("ministry_programs")
            .select("*")
            .eq("ministry_id", ministryData.id)
            .eq("is_active", true)
            .order("program_order"),
          supabase.from("ministry_activities").select("*").eq("ministry_id", ministryData.id).order("activity_order"),
          supabase
            .from("ministry_leadership")
            .select("*")
            .eq("ministry_id", ministryData.id)
            .eq("is_active", true)
            .order("leadership_order"),
        ])

        if (programsRes.error) throw programsRes.error
        if (activitiesRes.error) throw activitiesRes.error
        if (leadershipRes.error) throw leadershipRes.error

        setPrograms(programsRes.data || [])
        setActivities(activitiesRes.data || [])
        setLeadership(leadershipRes.data || [])
      }
    } catch (error) {
      console.error("Error fetching ministry data:", error)
      setError("Failed to load ministry content")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading ministry content...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !ministryData) {
    // Show fallback content if available, otherwise show error
    if (fallbackContent) {
      return <>{fallbackContent}</>
    }

    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Ministry Not Found</h1>
            <p className="text-gray-600">The requested ministry content is not available.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${ministryData.hero_image_url || "/placeholder.svg?height=400&width=800"}')`,
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SparklesIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{ministryData.hero_title || ministryData.title}</h1>
            <p className="text-xl">{ministryData.hero_subtitle || ministryData.description}</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      {ministryData.mission_statement && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <div className="card">
              <blockquote className="text-xl text-gray-700 italic leading-relaxed">
                "{ministryData.mission_statement}"
              </blockquote>
            </div>
          </div>
        </section>
      )}

      {/* Programs */}
      {programs.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title">Our Programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {programs.map((program) => (
                <div key={program.id} className="card hover:shadow-xl transition-shadow">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{program.program_name}</h3>
                  <div className="space-y-2 mb-4">
                    {program.schedule_time && (
                      <div className="flex items-center text-gray-600">
                        <ClockIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">{program.schedule_time}</span>
                      </div>
                    )}
                    {program.location && (
                      <div className="flex items-center text-gray-600">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">{program.location}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600">{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Activities */}
      {activities.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title">{ministryData.title} Activities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {activities.map((activity) => (
                <div key={activity.id} className="ministry-card">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${activity.image_url || "/placeholder.svg?height=200&width=300"}')`,
                    }}
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{activity.activity_name}</h3>
                    <p className="text-gray-600">{activity.description}</p>
                    {activity.activity_date && <p className="text-sm text-gray-500 mt-2">{activity.activity_date}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Leadership */}
      {leadership.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title">{ministryData.title} Leadership</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {leadership.map((leader) => (
                <div key={leader.id} className="card text-center">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
                    {leader.image_url && (
                      <img
                        src={leader.image_url || "/placeholder.svg"}
                        alt={leader.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{leader.name}</h3>
                  <p className="text-red-600 font-medium mb-3">{leader.position}</p>
                  <p className="text-gray-600">{leader.bio}</p>
                  {leader.contact_email && <p className="text-sm text-gray-500 mt-2">{leader.contact_email}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Leader Section (if no leadership team but has main leader) */}
      {leadership.length === 0 && ministryData.leader_name && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title">{ministryData.title} Leadership</h2>
            <div className="flex justify-center">
              <div className="card text-center max-w-md">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
                  {ministryData.leader_image_url && (
                    <img
                      src={ministryData.leader_image_url || "/placeholder.svg"}
                      alt={ministryData.leader_name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{ministryData.leader_name}</h3>
                <p className="text-red-600 font-medium mb-3">{ministryData.leader_position}</p>
                <p className="text-gray-600">{ministryData.leader_bio}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our {ministryData.title}</h2>
          <p className="text-xl mb-8">
            {ministryData.description || "Be part of our vibrant ministry community and grow in faith together."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/contact"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Get Involved
            </Link>
            <Link
              href="/gallery"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-3 px-8 rounded-lg transition-all"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
