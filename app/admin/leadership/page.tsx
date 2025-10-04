"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  PhotoIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "@heroicons/react/24/outline"

interface LeadershipMember {
  id: string
  name: string
  position: string
  category: "senior" | "elders" | "deacons" | "deaconess" | "ministry"
  bio?: string
  experience?: string
  specialization?: string
  background?: string
  ministry?: string
  description?: string
  image_url?: string
  storage_path?: string
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function AdminLeadership() {
  const { user, logout, isAdmin } = useAuth()
  const router = useRouter()
  const [leaders, setLeaders] = useState<LeadershipMember[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [showModal, setShowModal] = useState(false)
  const [editingLeader, setEditingLeader] = useState<LeadershipMember | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    position: "",
    category: "senior" as const,
    bio: "",
    experience: "",
    specialization: "",
    background: "",
    ministry: "",
    description: "",
    file: null as File | null,
    order_index: 0,
    is_active: true,
  })

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "senior", label: "Senior Leadership" },
    { value: "elders", label: "Elders" },
    { value: "deacons", label: "Deacons" },
    { value: "deaconess", label: "Deaconess" },
    { value: "ministry", label: "Ministry Leaders" },
  ]

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push("/admin")
      return
    }
    fetchLeaders()
  }, [user, isAdmin, router])

  const fetchLeaders = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("leadership")
        .select("*")
        .order("category", { ascending: true })
        .order("order_index", { ascending: true })

      if (error) throw error
      setLeaders(data || [])
    } catch (error) {
      console.error("Error fetching leaders:", error)
      toast.error("Error loading leadership data")
    } finally {
      setLoading(false)
    }
  }

  const uploadImage = async (file: File): Promise<{ url: string; path: string }> => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `leadership/${fileName}`

    const { error: uploadError } = await supabase.storage.from("leadership").upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from("leadership").getPublicUrl(filePath)
    return { url: data.publicUrl, path: filePath }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      let imageUrl = editingLeader?.image_url || ""
      let storagePath = editingLeader?.storage_path || ""

      if (formData.file) {
        // Delete old image if exists
        if (editingLeader?.storage_path) {
          await supabase.storage.from("leadership").remove([editingLeader.storage_path])
        }

        const { url, path } = await uploadImage(formData.file)
        imageUrl = url
        storagePath = path
      }

      const leaderData = {
        name: formData.name,
        position: formData.position,
        category: formData.category,
        bio: formData.bio,
        experience: formData.experience,
        specialization: formData.specialization,
        background: formData.background,
        ministry: formData.ministry,
        description: formData.description,
        ...(imageUrl && { image_url: imageUrl, storage_path: storagePath }),
        order_index: formData.order_index,
        is_active: formData.is_active,
      }

      if (editingLeader) {
        const { error } = await supabase.from("leadership").update(leaderData).eq("id", editingLeader.id)

        if (error) throw error
        toast.success("Leader updated successfully")
      } else {
        const { error } = await supabase.from("leadership").insert([leaderData])

        if (error) throw error
        toast.success("Leader added successfully")
      }

      setShowModal(false)
      setEditingLeader(null)
      resetForm()
      fetchLeaders()
    } catch (error) {
      console.error("Error saving leader:", error)
      toast.error("Error saving leader")
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string, storagePath?: string) => {
    if (!confirm("Are you sure you want to delete this leader?")) return

    try {
      if (storagePath) {
        await supabase.storage.from("leadership").remove([storagePath])
      }

      const { error } = await supabase.from("leadership").delete().eq("id", id)

      if (error) throw error
      toast.success("Leader deleted successfully")
      fetchLeaders()
    } catch (error) {
      console.error("Error deleting leader:", error)
      toast.error("Error deleting leader")
    }
  }

  const toggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase.from("leadership").update({ is_active: !currentStatus }).eq("id", id)

      if (error) throw error
      toast.success(`Leader ${!currentStatus ? "activated" : "deactivated"}`)
      fetchLeaders()
    } catch (error) {
      console.error("Error updating leader status:", error)
      toast.error("Error updating leader status")
    }
  }

  const updateOrder = async (id: string, newOrder: number) => {
    try {
      const { error } = await supabase.from("leadership").update({ order_index: newOrder }).eq("id", id)

      if (error) throw error
      fetchLeaders()
    } catch (error) {
      console.error("Error updating order:", error)
      toast.error("Error updating order")
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      position: "",
      category: "senior",
      bio: "",
      experience: "",
      specialization: "",
      background: "",
      ministry: "",
      description: "",
      file: null,
      order_index: 0,
      is_active: true,
    })
  }

  const openEditModal = (leader: LeadershipMember) => {
    setEditingLeader(leader)
    setFormData({
      name: leader.name,
      position: leader.position,
      category: leader.category,
      bio: leader.bio || "",
      experience: leader.experience || "",
      specialization: leader.specialization || "",
      background: leader.background || "",
      ministry: leader.ministry || "",
      description: leader.description || "",
      file: null,
      order_index: leader.order_index,
      is_active: leader.is_active,
    })
    setShowModal(true)
  }

  const filteredLeaders =
    selectedCategory === "all" ? leaders : leaders.filter((leader) => leader.category === selectedCategory)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading leadership data...</p>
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
              <Link href="/admin/dashboard" className="text-red-600 hover:text-red-700">
                ← Back to Dashboard
              </Link>
              <h1 className="text-xl font-semibold text-gray-800">Leadership Management</h1>
            </div>
            <button
              onClick={() => {
                resetForm()
                setEditingLeader(null)
                setShowModal(true)
              }}
              className="btn-primary flex items-center space-x-2"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Add Leader</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.value
                    ? "bg-red-600 text-white"
                    : "bg-white text-gray-700 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLeaders.map((leader) => (
            <div key={leader.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative">
                <img
                  src={leader.image_url || "/placeholder.svg?height=200&width=300"}
                  alt={leader.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  <button
                    onClick={() => toggleActive(leader.id, leader.is_active)}
                    className={`p-1 rounded-full ${leader.is_active ? "bg-green-500" : "bg-gray-500"} text-white`}
                  >
                    {leader.is_active ? <EyeIcon className="h-4 w-4" /> : <EyeSlashIcon className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{leader.name}</h3>
                    <p className="text-red-600 font-medium">{leader.position}</p>
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full mt-1">
                      {leader.category}
                    </span>
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => updateOrder(leader.id, leader.order_index - 1)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <ArrowUpIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => updateOrder(leader.id, leader.order_index + 1)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <ArrowDownIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {leader.bio && <p className="text-gray-600 text-sm mb-3 line-clamp-3">{leader.bio}</p>}

                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Order: {leader.order_index}</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openEditModal(leader)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(leader.id, leader.storage_path)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLeaders.length === 0 && (
          <div className="text-center py-12">
            <PhotoIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No leaders found</h3>
            <p className="text-gray-500">Add your first leader to get started</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {editingLeader ? "Edit Leader" : "Add New Leader"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Leader Image</label>
                  {editingLeader?.image_url && !formData.file && (
                    <div className="mb-3">
                      <img
                        src={editingLeader.image_url || "/placeholder.svg"}
                        alt="Current"
                        className="h-32 w-32 object-cover rounded-lg"
                      />
                      <p className="text-xs text-gray-500 mt-1">Current image</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {editingLeader
                      ? "Upload a new image to replace the current one"
                      : "Upload an image for this leader"}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                    <input
                      type="text"
                      required
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                    <select
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    >
                      <option value="senior">Senior Leadership</option>
                      <option value="elders">Elders</option>
                      <option value="deacons">Deacons</option>
                      <option value="deaconess">Deaconess</option>
                      <option value="ministry">Ministry Leaders</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Order Index</label>
                    <input
                      type="number"
                      value={formData.order_index}
                      onChange={(e) => setFormData({ ...formData, order_index: Number.parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Biography</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                    <input
                      type="text"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., 15+ years in ministry"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                    <input
                      type="text"
                      value={formData.specialization}
                      onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., Youth Ministry, Counseling"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Background</label>
                    <input
                      type="text"
                      value={formData.background}
                      onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., Business Executive"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ministry</label>
                    <input
                      type="text"
                      value={formData.ministry}
                      onChange={(e) => setFormData({ ...formData, ministry: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., Youth Ministry"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Brief description for ministry leaders"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
                    Active (visible on website)
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false)
                      setEditingLeader(null)
                      resetForm()
                    }}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={uploading} className="btn-primary disabled:opacity-50">
                    {uploading ? "Saving..." : editingLeader ? "Update Leader" : "Add Leader"}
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
