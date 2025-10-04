"use client"

import { useState, useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

interface LeadershipMember {
  id: string
  name: string
  position: string
  category: "senior" | "elders" | "deacons" | "ministry"
  bio?: string
  experience?: string
  specialization?: string
  background?: string
  ministry?: string
  description?: string
  image_url?: string
  order_index: number
  is_active: boolean
}

export default function Leadership() {
  const [leaders, setLeaders] = useState<LeadershipMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaders()
  }, [])

  const fetchLeaders = async () => {
    try {
      const { data, error } = await supabase
        .from("leadership")
        .select("*")
        .eq("is_active", true)
        .order("category", { ascending: true })
        .order("order_index", { ascending: true })

      if (error) {
        console.error("Error fetching leaders:", error)
        // Fall back to static data if database fails
        setLeaders(fallbackLeaders)
        return
      }

      setLeaders(data || fallbackLeaders)
    } catch (error) {
      console.error("Error fetching leaders:", error)
      setLeaders(fallbackLeaders)
    } finally {
      setLoading(false)
    }
  }

  // Fallback data in case database is not available
  const fallbackLeaders: LeadershipMember[] = [
    {
      id: "1",
      name: "Rev. Dr. Emmanuel Asante",
      position: "Senior Pastor",
      category: "senior",
      image_url: "/images/about/about1.jpg",
      bio: "Rev. Dr. Emmanuel Asante has been serving as Senior Pastor of Living Faith Assembly for over 15 years. He holds a Doctor of Divinity degree and is passionate about discipleship and community outreach.",
      experience: "20+ years in ministry",
      specialization: "Pastoral Care, Church Growth, Biblical Teaching",
      order_index: 0,
      is_active: true,
    },
    {
      id: "2",
      name: "Rev. Grace Mensah",
      position: "Associate Pastor",
      category: "senior",
      image_url: "/images/about/about2.jpg",
      bio: "Rev. Grace Mensah serves as Associate Pastor with a special focus on women's ministry and family counseling. She has been instrumental in developing our community outreach programs.",
      experience: "12+ years in ministry",
      specialization: "Women's Ministry, Family Counseling, Community Outreach",
      order_index: 1,
      is_active: true,
    },
    {
      id: "3",
      name: "Pastor Michael Osei",
      position: "Assistant Pastor",
      category: "senior",
      image_url: "/images/about/about3.jpg",
      bio: "Pastor Michael Osei leads our youth ministry and evangelism efforts. His dynamic preaching and passion for reaching the lost has been a blessing to our church.",
      experience: "8+ years in ministry",
      specialization: "Youth Ministry, Evangelism, Discipleship",
      order_index: 2,
      is_active: true,
    },
  ]

  const seniorLeadership = leaders.filter((leader) => leader.category === "senior")
  const elders = leaders.filter((leader) => leader.category === "elders")
  const deacons = leaders.filter((leader) => leader.category === "deacons")
  const ministryHeads = leaders.filter((leader) => leader.category === "ministry")

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading leadership...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Leadership</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Meet the dedicated leaders who guide and serve our church family
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Servant Leadership</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our leadership team is committed to serving God and His people with integrity, wisdom, and love. Each leader
            brings unique gifts and experiences that contribute to the spiritual growth and well-being of our church
            family. We believe in collaborative leadership that follows biblical principles and seeks God's guidance in
            all decisions.
          </p>
        </div>
      </section>

      {/* Senior Leadership */}
      {seniorLeadership.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Senior Pastoral Team</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {seniorLeadership.map((leader, index) => (
                <div key={leader.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <img
                    src={leader.image_url || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-full h-80 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{leader.name}</h3>
                    <p className="text-red-600 font-medium mb-4">{leader.position}</p>
                    {leader.bio && <p className="text-gray-600 text-sm mb-4 leading-relaxed">{leader.bio}</p>}

                    <div className="border-t pt-4 space-y-2">
                      {leader.experience && (
                        <div>
                          <span className="font-medium text-gray-700">Experience: </span>
                          <span className="text-gray-600 text-sm">{leader.experience}</span>
                        </div>
                      )}
                      {leader.specialization && (
                        <div>
                          <span className="font-medium text-gray-700">Specialization: </span>
                          <span className="text-gray-600 text-sm">{leader.specialization}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Elders */}
      {elders.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Church Elders</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {elders.map((elder, index) => (
                <div key={elder.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <img
                    src={elder.image_url || "/placeholder.svg"}
                    alt={elder.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{elder.name}</h3>
                    <p className="text-red-600 font-medium mb-4">{elder.position}</p>
                    {elder.bio && <p className="text-gray-600 text-sm mb-4 leading-relaxed">{elder.bio}</p>}

                    {elder.background && (
                      <div className="border-t pt-4">
                        <span className="font-medium text-gray-700">Background: </span>
                        <span className="text-gray-600 text-sm">{elder.background}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deacons */}
      {deacons.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Deacons & Deaconesses</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {deacons.map((deacon, index) => (
                <div key={deacon.id} className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
                  <img
                    src={deacon.image_url || "/placeholder.svg"}
                    alt={deacon.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{deacon.name}</h3>
                    <p className="text-red-600 font-medium text-sm mb-2">{deacon.position}</p>
                    {deacon.ministry && <p className="text-gray-600 text-sm">{deacon.ministry}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ministry Heads */}
      {ministryHeads.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Ministry Leaders</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ministryHeads.map((leader, index) => (
                <div key={leader.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <img
                    src={leader.image_url || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{leader.name}</h3>
                    <p className="text-red-600 font-medium mb-1">{leader.position}</p>
                    {leader.ministry && <p className="text-gray-500 text-sm mb-3">{leader.ministry}</p>}
                    {leader.description && <p className="text-gray-600 text-sm">{leader.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Leadership Principles */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Leadership Principles</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Servant Leadership</h3>
              <p className="text-gray-600">
                Following Christ's example, our leaders serve rather than seek to be served, putting the needs of others
                before their own.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Biblical Foundation</h3>
              <p className="text-gray-600">
                All leadership decisions and actions are grounded in biblical principles and guided by the Holy Spirit.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Collaborative Approach</h3>
              <p className="text-gray-600">
                We believe in team leadership where different gifts and perspectives contribute to wise decision-making.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Accountability</h3>
              <p className="text-gray-600">
                Our leaders are accountable to God, to each other, and to the church body they serve.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/about/structure" className="btn-primary mr-4">
              Church Structure
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Leadership
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
