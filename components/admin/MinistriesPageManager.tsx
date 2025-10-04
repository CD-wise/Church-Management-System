"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { UserGroupIcon, PlusIcon, TrashIcon, PencilIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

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
  created_at: string
  updated_at: string
}

interface MinistryProgram {
  id: string
  ministry_id: string
  program_name: string
  description: string
  schedule_time: string
  location: string
  program_order: number
  is_active: boolean
}

interface MinistryActivity {
  id: string
  ministry_id: string
  activity_name: string
  description: string
  image_url: string
  activity_date: string
  activity_order: number
  is_featured: boolean
}

interface MinistryLeadership {
  id: string
  ministry_id: string
  name: string
  position: string
  bio: string
  image_url: string
  contact_email: string
  leadership_order: number
  is_active: boolean
}

const ministrySlugs = [
  { slug: "children", name: "Children's Ministry" },
  { slug: "youth", name: "Youth Ministry" },
  { slug: "women", name: "Women's Ministry" },
  { slug: "men", name: "Men's Ministry (PEMEM)" },
  { slug: "music", name: "Music Ministry" },
  { slug: "evangelism", name: "Evangelism Ministry" },
  { slug: "ushering", name: "Ushering Ministry" },
]

export default function MinistriesPageManager() {
  const [ministries, setMinistries] = useState<MinistryPage[]>([])
  const [programs, setPrograms] = useState<MinistryProgram[]>([])
  const [activities, setActivities] = useState<MinistryActivity[]>([])
  const [leadership, setLeadership] = useState<MinistryLeadership[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedMinistry, setSelectedMinistry] = useState<MinistryPage | null>(null)
  const [activeMinistryId, setActiveMinistryId] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  // Modal states
  const [showMinistryModal, setShowMinistryModal] = useState(false)
  const [showProgramModal, setShowProgramModal] = useState(false)
  const [showActivityModal, setShowActivityModal] = useState(false)
  const [showLeadershipModal, setShowLeadershipModal] = useState(false)

  // Selected items for editing
  const [selectedProgram, setSelectedProgram] = useState<MinistryProgram | null>(null)
  const [selectedActivity, setSelectedActivity] = useState<MinistryActivity | null>(null)
  const [selectedLeader, setSelectedLeader] = useState<MinistryLeadership | null>(null)

  // Form data states
  const [ministryFormData, setMinistryFormData] = useState({
    ministry_slug: "",
    title: "",
    hero_title: "",
    hero_subtitle: "",
    hero_image_url: "",
    mission_statement: "",
    description: "",
    leader_name: "",
    leader_position: "",
    leader_image_url: "",
    leader_bio: "",
    contact_info: {},
    is_published: true,
    hero_image_file: null as File | null,
    leader_image_file: null as File | null,
  })

  const [programFormData, setProgramFormData] = useState({
    program_name: "",
    description: "",
    schedule_time: "",
    location: "",
    program_order: 0,
    is_active: true,
  })

  const [activityFormData, setActivityFormData] = useState({
    activity_name: "",
    description: "",
    image_url: "",
    activity_date: "",
    activity_order: 0,
    is_featured: false,
    image_file: null as File | null,
  })

  const [leadershipFormData, setLeadershipFormData] = useState({
    name: "",
    position: "",
    bio: "",
    image_url: "",
    contact_email: "",
    leadership_order: 0,
    is_active: true,
    image_file: null as File | null,
  })

  useEffect(() => {
    fetchMinistries()
  }, [])

  useEffect(() => {
    if (activeMinistryId) {
      fetchMinistryData(activeMinistryId)
    }
  }, [activeMinistryId])

  const fetchMinistries = async () => {
    try {
      const { data, error } = await supabase.from("ministry_pages").select("*").order("ministry_slug")

      if (error) throw error
      setMinistries(data || [])
    } catch (error) {
      console.error("Error fetching ministries:", error)
      toast.error("Error loading ministries")
    } finally {
      setLoading(false)
    }
  }

  const fetchMinistryData = async (ministryId: string) => {
    try {
      const [programsRes, activitiesRes, leadershipRes] = await Promise.all([
        supabase.from("ministry_programs").select("*").eq("ministry_id", ministryId).order("program_order"),
        supabase.from("ministry_activities").select("*").eq("ministry_id", ministryId).order("activity_order"),
        supabase.from("ministry_leadership").select("*").eq("ministry_id", ministryId).order("leadership_order"),
      ])

      if (programsRes.error) throw programsRes.error
      if (activitiesRes.error) throw activitiesRes.error
      if (leadershipRes.error) throw leadershipRes.error

      setPrograms(programsRes.data || [])
      setActivities(activitiesRes.data || [])
      setLeadership(leadershipRes.data || [])
    } catch (error) {
      console.error("Error fetching ministry data:", error)
      toast.error("Error loading ministry data")
    }
  }

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `ministries/${fileName}`

    const { error: uploadError } = await supabase.storage.from("gallery-images").upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from("gallery-images").getPublicUrl(filePath)

    return data.publicUrl
  }

  const handleMinistrySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("User not authenticated")

      let heroImageUrl = ministryFormData.hero_image_url
      let leaderImageUrl = ministryFormData.leader_image_url

      if (ministryFormData.hero_image_file) {
        heroImageUrl = await uploadImage(ministryFormData.hero_image_file)
      }

      if (ministryFormData.leader_image_file) {
        leaderImageUrl = await uploadImage(ministryFormData.leader_image_file)
      }

      const ministryData = {
        ministry_slug: ministryFormData.ministry_slug,
        title: ministryFormData.title,
        hero_title: ministryFormData.hero_title,
        hero_subtitle: ministryFormData.hero_subtitle,
        hero_image_url: heroImageUrl,
        mission_statement: ministryFormData.mission_statement,
        description: ministryFormData.description,
        leader_name: ministryFormData.leader_name,
        leader_position: ministryFormData.leader_position,
        leader_image_url: leaderImageUrl,
        leader_bio: ministryFormData.leader_bio,
        contact_info: ministryFormData.contact_info,
        is_published: ministryFormData.is_published,
        updated_by: user.id,
        updated_at: new Date().toISOString(),
      }

      if (selectedMinistry) {
        const { error } = await supabase.from("ministry_pages").update(ministryData).eq("id", selectedMinistry.id)
        if (error) throw error
        toast.success("Ministry updated successfully!")
      } else {
        const { error } = await supabase.from("ministry_pages").insert([ministryData])
        if (error) throw error
        toast.success("Ministry created successfully!")
      }

      setShowMinistryModal(false)
      setSelectedMinistry(null)
      resetMinistryForm()
      fetchMinistries()
    } catch (error) {
      console.error("Error saving ministry:", error)
      toast.error("Error saving ministry")
    } finally {
      setUploading(false)
    }
  }

  const handleProgramSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeMinistryId) return

    try {
      const programData = {
        ministry_id: activeMinistryId,
        ...programFormData,
      }

      if (selectedProgram) {
        const { error } = await supabase.from("ministry_programs").update(programData).eq("id", selectedProgram.id)
        if (error) throw error
        toast.success("Program updated successfully!")
      } else {
        const { error } = await supabase.from("ministry_programs").insert([programData])
        if (error) throw error
        toast.success("Program created successfully!")
      }

      setShowProgramModal(false)
      setSelectedProgram(null)
      resetProgramForm()
      fetchMinistryData(activeMinistryId)
    } catch (error) {
      console.error("Error saving program:", error)
      toast.error("Error saving program")
    }
  }

  const handleActivitySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeMinistryId) return

    setUploading(true)

    try {
      let imageUrl = activityFormData.image_url

      if (activityFormData.image_file) {
        imageUrl = await uploadImage(activityFormData.image_file)
      }

      const activityData = {
        ministry_id: activeMinistryId,
        activity_name: activityFormData.activity_name,
        description: activityFormData.description,
        image_url: imageUrl,
        activity_date: activityFormData.activity_date || null,
        activity_order: activityFormData.activity_order,
        is_featured: activityFormData.is_featured,
      }

      if (selectedActivity) {
        const { error } = await supabase.from("ministry_activities").update(activityData).eq("id", selectedActivity.id)
        if (error) throw error
        toast.success("Activity updated successfully!")
      } else {
        const { error } = await supabase.from("ministry_activities").insert([activityData])
        if (error) throw error
        toast.success("Activity created successfully!")
      }

      setShowActivityModal(false)
      setSelectedActivity(null)
      resetActivityForm()
      fetchMinistryData(activeMinistryId)
    } catch (error) {
      console.error("Error saving activity:", error)
      toast.error("Error saving activity")
    } finally {
      setUploading(false)
    }
  }

  const handleLeadershipSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeMinistryId) return

    setUploading(true)

    try {
      let imageUrl = leadershipFormData.image_url

      if (leadershipFormData.image_file) {
        imageUrl = await uploadImage(leadershipFormData.image_file)
      }

      const leaderData = {
        ministry_id: activeMinistryId,
        name: leadershipFormData.name,
        position: leadershipFormData.position,
        bio: leadershipFormData.bio,
        image_url: imageUrl,
        contact_email: leadershipFormData.contact_email,
        leadership_order: leadershipFormData.leadership_order,
        is_active: leadershipFormData.is_active,
      }

      if (selectedLeader) {
        const { error } = await supabase.from("ministry_leadership").update(leaderData).eq("id", selectedLeader.id)
        if (error) throw error
        toast.success("Leader updated successfully!")
      } else {
        const { error } = await supabase.from("ministry_leadership").insert([leaderData])
        if (error) throw error
        toast.success("Leader added successfully!")
      }

      setShowLeadershipModal(false)
      setSelectedLeader(null)
      resetLeadershipForm()
      fetchMinistryData(activeMinistryId)
    } catch (error) {
      console.error("Error saving leader:", error)
      toast.error("Error saving leader")
    } finally {
      setUploading(false)
    }
  }

  const resetMinistryForm = () => {
    setMinistryFormData({
      ministry_slug: "",
      title: "",
      hero_title: "",
      hero_subtitle: "",
      hero_image_url: "",
      mission_statement: "",
      description: "",
      leader_name: "",
      leader_position: "",
      leader_image_url: "",
      leader_bio: "",
      contact_info: {},
      is_published: true,
      hero_image_file: null,
      leader_image_file: null,
    })
  }

  const resetProgramForm = () => {
    setProgramFormData({
      program_name: "",
      description: "",
      schedule_time: "",
      location: "",
      program_order: programs.length,
      is_active: true,
    })
  }

  const resetActivityForm = () => {
    setActivityFormData({
      activity_name: "",
      description: "",
      image_url: "",
      activity_date: "",
      activity_order: activities.length,
      is_featured: false,
      image_file: null,
    })
  }

  const resetLeadershipForm = () => {
    setLeadershipFormData({
      name: "",
      position: "",
      bio: "",
      image_url: "",
      contact_email: "",
      leadership_order: leadership.length,
      is_active: true,
      image_file: null,
    })
  }

  const handleDeleteMinistry = async (ministry: MinistryPage) => {
    if (!confirm(`Are you sure you want to delete ${ministry.title}?`)) return

    try {
      const { error } = await supabase.from("ministry_pages").delete().eq("id", ministry.id)
      if (error) throw error

      toast.success("Ministry deleted successfully!")
      fetchMinistries()
      if (activeMinistryId === ministry.id) {
        setActiveMinistryId(null)
        setPrograms([])
        setActivities([])
        setLeadership([])
      }
    } catch (error) {
      console.error("Error deleting ministry:", error)
      toast.error("Error deleting ministry")
    }
  }

  const handleDeleteProgram = async (program: MinistryProgram) => {
    if (!confirm("Are you sure you want to delete this program?")) return

    try {
      const { error } = await supabase.from("ministry_programs").delete().eq("id", program.id)
      if (error) throw error

      toast.success("Program deleted successfully!")
      fetchMinistryData(activeMinistryId!)
    } catch (error) {
      console.error("Error deleting program:", error)
      toast.error("Error deleting program")
    }
  }

  const handleDeleteActivity = async (activity: MinistryActivity) => {
    if (!confirm("Are you sure you want to delete this activity?")) return

    try {
      const { error } = await supabase.from("ministry_activities").delete().eq("id", activity.id)
      if (error) throw error

      toast.success("Activity deleted successfully!")
      fetchMinistryData(activeMinistryId!)
    } catch (error) {
      console.error("Error deleting activity:", error)
      toast.error("Error deleting activity")
    }
  }

  const handleDeleteLeader = async (leader: MinistryLeadership) => {
    if (!confirm("Are you sure you want to delete this leader?")) return

    try {
      const { error } = await supabase.from("ministry_leadership").delete().eq("id", leader.id)
      if (error) throw error

      toast.success("Leader deleted successfully!")
      fetchMinistryData(activeMinistryId!)
    } catch (error) {
      console.error("Error deleting leader:", error)
      toast.error("Error deleting leader")
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading ministries...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Ministries Management</h3>
          <p className="text-gray-600">Manage all ministry pages, programs, activities, and leadership</p>
        </div>
        <button
          onClick={() => {
            setSelectedMinistry(null)
            resetMinistryForm()
            setShowMinistryModal(true)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Create Ministry</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ministries List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h4 className="font-semibold text-gray-800">Ministries</h4>
          </div>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {ministries.map((ministry) => (
              <div
                key={ministry.id}
                className={`p-4 cursor-pointer hover:bg-gray-50 ${
                  activeMinistryId === ministry.id ? "bg-red-50 border-l-4 border-red-500" : ""
                }`}
                onClick={() => setActiveMinistryId(ministry.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-800">{ministry.title}</h5>
                    <p className="text-sm text-gray-600">/{ministry.ministry_slug}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs ${
                          ministry.is_published ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {ministry.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedMinistry(ministry)
                        setMinistryFormData({
                          ministry_slug: ministry.ministry_slug,
                          title: ministry.title,
                          hero_title: ministry.hero_title || "",
                          hero_subtitle: ministry.hero_subtitle || "",
                          hero_image_url: ministry.hero_image_url || "",
                          mission_statement: ministry.mission_statement || "",
                          description: ministry.description || "",
                          leader_name: ministry.leader_name || "",
                          leader_position: ministry.leader_position || "",
                          leader_image_url: ministry.leader_image_url || "",
                          leader_bio: ministry.leader_bio || "",
                          contact_info: ministry.contact_info || {},
                          is_published: ministry.is_published,
                          hero_image_file: null,
                          leader_image_file: null,
                        })
                        setShowMinistryModal(true)
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteMinistry(ministry)
                      }}
                      className="text-red-400 hover:text-red-600"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {ministries.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <UserGroupIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>No ministries created yet</p>
            </div>
          )}
        </div>

        {/* Ministry Details */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
          {activeMinistryId ? (
            <>
              {/* Tab Navigation */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-4">
                  {[
                    { id: "programs", name: "Programs" },
                    { id: "activities", name: "Activities" },
                    { id: "leadership", name: "Leadership" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? "border-red-500 text-red-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-4">
                {activeTab === "programs" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h5 className="font-semibold text-gray-800">Programs</h5>
                      <button
                        onClick={() => {
                          setSelectedProgram(null)
                          resetProgramForm()
                          setShowProgramModal(true)
                        }}
                        className="btn-secondary text-sm flex items-center space-x-1"
                      >
                        <PlusIcon className="h-4 w-4" />
                        <span>Add Program</span>
                      </button>
                    </div>
                    <div className="space-y-3">
                      {programs.map((program) => (
                        <div key={program.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h6 className="font-medium text-gray-800">{program.program_name}</h6>
                              <p className="text-sm text-gray-600">{program.description}</p>
                              <div className="text-xs text-gray-500 mt-1">
                                {program.schedule_time} • {program.location}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedProgram(program)
                                  setProgramFormData({
                                    program_name: program.program_name,
                                    description: program.description || "",
                                    schedule_time: program.schedule_time || "",
                                    location: program.location || "",
                                    program_order: program.program_order,
                                    is_active: program.is_active,
                                  })
                                  setShowProgramModal(true)
                                }}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <PencilIcon className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProgram(program)}
                                className="text-red-400 hover:text-red-600"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      {programs.length === 0 && <p className="text-gray-500 text-center py-8">No programs added yet</p>}
                    </div>
                  </div>
                )}

                {activeTab === "activities" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h5 className="font-semibold text-gray-800">Activities</h5>
                      <button
                        onClick={() => {
                          setSelectedActivity(null)
                          resetActivityForm()
                          setShowActivityModal(true)
                        }}
                        className="btn-secondary text-sm flex items-center space-x-1"
                      >
                        <PlusIcon className="h-4 w-4" />
                        <span>Add Activity</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activities.map((activity) => (
                        <div key={activity.id} className="border border-gray-200 rounded-lg overflow-hidden">
                          {activity.image_url && (
                            <img
                              src={activity.image_url || "/placeholder.svg"}
                              alt={activity.activity_name}
                              className="w-full h-32 object-cover"
                            />
                          )}
                          <div className="p-3">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h6 className="font-medium text-gray-800">{activity.activity_name}</h6>
                                <p className="text-sm text-gray-600 line-clamp-2">{activity.description}</p>
                                {activity.activity_date && (
                                  <p className="text-xs text-gray-500 mt-1">{activity.activity_date}</p>
                                )}
                              </div>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => {
                                    setSelectedActivity(activity)
                                    setActivityFormData({
                                      activity_name: activity.activity_name,
                                      description: activity.description || "",
                                      image_url: activity.image_url || "",
                                      activity_date: activity.activity_date || "",
                                      activity_order: activity.activity_order,
                                      is_featured: activity.is_featured,
                                      image_file: null,
                                    })
                                    setShowActivityModal(true)
                                  }}
                                  className="text-gray-400 hover:text-gray-600"
                                >
                                  <PencilIcon className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteActivity(activity)}
                                  className="text-red-400 hover:text-red-600"
                                >
                                  <TrashIcon className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      {activities.length === 0 && (
                        <div className="col-span-2 text-gray-500 text-center py-8">No activities added yet</div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "leadership" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h5 className="font-semibold text-gray-800">Leadership Team</h5>
                      <button
                        onClick={() => {
                          setSelectedLeader(null)
                          resetLeadershipForm()
                          setShowLeadershipModal(true)
                        }}
                        className="btn-secondary text-sm flex items-center space-x-1"
                      >
                        <PlusIcon className="h-4 w-4" />
                        <span>Add Leader</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {leadership.map((leader) => (
                        <div key={leader.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-12 h-12 bg-gray-300 rounded-full flex-shrink-0">
                              {leader.image_url && (
                                <img
                                  src={leader.image_url || "/placeholder.svg"}
                                  alt={leader.name}
                                  className="w-full h-full object-cover rounded-full"
                                />
                              )}
                            </div>
                            <div className="flex-1">
                              <h6 className="font-medium text-gray-800">{leader.name}</h6>
                              <p className="text-sm text-red-600">{leader.position}</p>
                              <p className="text-xs text-gray-600 line-clamp-2">{leader.bio}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedLeader(leader)
                                  setLeadershipFormData({
                                    name: leader.name,
                                    position: leader.position,
                                    bio: leader.bio || "",
                                    image_url: leader.image_url || "",
                                    contact_email: leader.contact_email || "",
                                    leadership_order: leader.leadership_order,
                                    is_active: leader.is_active,
                                    image_file: null,
                                  })
                                  setShowLeadershipModal(true)
                                }}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <PencilIcon className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteLeader(leader)}
                                className="text-red-400 hover:text-red-600"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      {leadership.length === 0 && (
                        <div className="col-span-2 text-gray-500 text-center py-8">No leaders added yet</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <UserGroupIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>Select a ministry to manage its content</p>
            </div>
          )}
        </div>
      </div>

      {/* Ministry Modal */}
      {showMinistryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {selectedMinistry ? "Edit Ministry" : "Create Ministry"}
                </h3>
                <button onClick={() => setShowMinistryModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleMinistrySubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ministry Slug *</label>
                    <select
                      value={ministryFormData.ministry_slug}
                      onChange={(e) => setMinistryFormData((prev) => ({ ...prev, ministry_slug: e.target.value }))}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="">Select ministry type</option>
                      {ministrySlugs.map((ministry) => (
                        <option key={ministry.slug} value={ministry.slug}>
                          {ministry.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ministry Title *</label>
                    <input
                      type="text"
                      value={ministryFormData.title}
                      onChange={(e) => setMinistryFormData((prev) => ({ ...prev, title: e.target.value }))}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hero Title</label>
                    <input
                      type="text"
                      value={ministryFormData.hero_title}
                      onChange={(e) => setMinistryFormData((prev) => ({ ...prev, hero_title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hero Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setMinistryFormData((prev) => ({ ...prev, hero_image_file: e.target.files?.[0] || null }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hero Subtitle</label>
                  <textarea
                    value={ministryFormData.hero_subtitle}
                    onChange={(e) => setMinistryFormData((prev) => ({ ...prev, hero_subtitle: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mission Statement</label>
                  <textarea
                    value={ministryFormData.mission_statement}
                    onChange={(e) => setMinistryFormData((prev) => ({ ...prev, mission_statement: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={ministryFormData.description}
                    onChange={(e) => setMinistryFormData((prev) => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Leader Name</label>
                    <input
                      type="text"
                      value={ministryFormData.leader_name}
                      onChange={(e) => setMinistryFormData((prev) => ({ ...prev, leader_name: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Leader Position</label>
                    <input
                      type="text"
                      value={ministryFormData.leader_position}
                      onChange={(e) => setMinistryFormData((prev) => ({ ...prev, leader_position: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Leader Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setMinistryFormData((prev) => ({ ...prev, leader_image_file: e.target.files?.[0] || null }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Leader Bio</label>
                  <textarea
                    value={ministryFormData.leader_bio}
                    onChange={(e) => setMinistryFormData((prev) => ({ ...prev, leader_bio: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="ministry_published"
                    checked={ministryFormData.is_published}
                    onChange={(e) => setMinistryFormData((prev) => ({ ...prev, is_published: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="ministry_published" className="ml-2 text-sm text-gray-700">
                    Publish ministry page
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowMinistryModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Saving..." : selectedMinistry ? "Update Ministry" : "Create Ministry"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Program Modal */}
      {showProgramModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {selectedProgram ? "Edit Program" : "Add Program"}
                </h3>
                <button onClick={() => setShowProgramModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleProgramSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Program Name *</label>
                  <input
                    type="text"
                    value={programFormData.program_name}
                    onChange={(e) => setProgramFormData((prev) => ({ ...prev, program_name: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={programFormData.description}
                    onChange={(e) => setProgramFormData((prev) => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Schedule Time</label>
                  <input
                    type="text"
                    value={programFormData.schedule_time}
                    onChange={(e) => setProgramFormData((prev) => ({ ...prev, schedule_time: e.target.value }))}
                    placeholder="e.g., Sunday 10:00 AM - 12:00 PM"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={programFormData.location}
                    onChange={(e) => setProgramFormData((prev) => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="program_active"
                    checked={programFormData.is_active}
                    onChange={(e) => setProgramFormData((prev) => ({ ...prev, is_active: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="program_active" className="ml-2 text-sm text-gray-700">
                    Active program
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowProgramModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary px-6 py-2">
                    {selectedProgram ? "Update Program" : "Add Program"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Activity Modal */}
      {showActivityModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {selectedActivity ? "Edit Activity" : "Add Activity"}
                </h3>
                <button onClick={() => setShowActivityModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleActivitySubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activity Name *</label>
                  <input
                    type="text"
                    value={activityFormData.activity_name}
                    onChange={(e) => setActivityFormData((prev) => ({ ...prev, activity_name: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={activityFormData.description}
                    onChange={(e) => setActivityFormData((prev) => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activity Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setActivityFormData((prev) => ({ ...prev, image_file: e.target.files?.[0] || null }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activity Date</label>
                  <input
                    type="date"
                    value={activityFormData.activity_date}
                    onChange={(e) => setActivityFormData((prev) => ({ ...prev, activity_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="activity_featured"
                    checked={activityFormData.is_featured}
                    onChange={(e) => setActivityFormData((prev) => ({ ...prev, is_featured: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="activity_featured" className="ml-2 text-sm text-gray-700">
                    Featured activity
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowActivityModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Saving..." : selectedActivity ? "Update Activity" : "Add Activity"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Leadership Modal */}
      {showLeadershipModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">{selectedLeader ? "Edit Leader" : "Add Leader"}</h3>
                <button onClick={() => setShowLeadershipModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleLeadershipSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    value={leadershipFormData.name}
                    onChange={(e) => setLeadershipFormData((prev) => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Position *</label>
                  <input
                    type="text"
                    value={leadershipFormData.position}
                    onChange={(e) => setLeadershipFormData((prev) => ({ ...prev, position: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  <textarea
                    value={leadershipFormData.bio}
                    onChange={(e) => setLeadershipFormData((prev) => ({ ...prev, bio: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setLeadershipFormData((prev) => ({ ...prev, image_file: e.target.files?.[0] || null }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                  <input
                    type="email"
                    value={leadershipFormData.contact_email}
                    onChange={(e) => setLeadershipFormData((prev) => ({ ...prev, contact_email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="leader_active"
                    checked={leadershipFormData.is_active}
                    onChange={(e) => setLeadershipFormData((prev) => ({ ...prev, is_active: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="leader_active" className="ml-2 text-sm text-gray-700">
                    Active leader
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowLeadershipModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Saving..." : selectedLeader ? "Update Leader" : "Add Leader"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
