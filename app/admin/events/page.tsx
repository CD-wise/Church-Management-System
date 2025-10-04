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
  CalendarIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  StarIcon,
} from "@heroicons/react/24/outline"
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid"

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  event_time: string
  end_date?: string
  location: string
  image_url?: string
  storage_path?: string
  is_featured: boolean
  is_active: boolean
  order_index: number
  created_at: string
  updated_at: string
}

export default function AdminEvents() {
  const { user, isAdmin } = useAuth()
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    event_date: "",
    event_time: "",
    end_date: "",
    location: "",
    file: null as File | null,
    is_featured: false,
    is_active: true,
    order_index: 0,
  })

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push("/admin")
      return
    }
    fetchEvents()
  }, [user, isAdmin, router])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("event_date", { ascending: true })
        .order("order_index", { ascending: true })

      if (error) throw error
      setEvents(data || [])
    } catch (error) {
      console.error("Error fetching events:", error)
      toast.error("Error loading events")
    } finally {
      setLoading(false)
    }
  }

  const uploadImage = async (file: File): Promise<{ url: string; path: string }> => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `events/${fileName}`

    const { error: uploadError } = await supabase.storage.from("events").upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from("events").getPublicUrl(filePath)
    return { url: data.publicUrl, path: filePath }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      let imageUrl = editingEvent?.image_url || ""
      let storagePath = editingEvent?.storage_path || ""

      if (formData.file) {
        if (editingEvent?.storage_path) {
          await supabase.storage.from("events").remove([editingEvent.storage_path])
        }

        const { url, path } = await uploadImage(formData.file)
        imageUrl = url
        storagePath = path
      }

      const eventData = {
        title: formData.title,
        description: formData.description,
        event_date: formData.event_date,
        event_time: formData.event_time,
        end_date: formData.end_date || null,
        location: formData.location,
        ...(imageUrl && { image_url: imageUrl, storage_path: storagePath }),
        is_featured: formData.is_featured,
        is_active: formData.is_active,
        order_index: formData.order_index,
        created_by: user?.id,
      }

      if (editingEvent) {
        const { error } = await supabase.from("events").update(eventData).eq("id", editingEvent.id)
        if (error) throw error
        toast.success("Event updated successfully")
      } else {
        const { error } = await supabase.from("events").insert([eventData])
        if (error) throw error
        toast.success("Event added successfully")
      }

      setShowModal(false)
      setEditingEvent(null)
      resetForm()
      fetchEvents()
    } catch (error) {
      console.error("Error saving event:", error)
      toast.error("Error saving event")
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string, storagePath?: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return

    try {
      if (storagePath) {
        await supabase.storage.from("events").remove([storagePath])
      }

      const { error } = await supabase.from("events").delete().eq("id", id)
      if (error) throw error

      toast.success("Event deleted successfully")
      fetchEvents()
    } catch (error) {
      console.error("Error deleting event:", error)
      toast.error("Error deleting event")
    }
  }

  const toggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase.from("events").update({ is_active: !currentStatus }).eq("id", id)
      if (error) throw error

      toast.success(`Event ${!currentStatus ? "activated" : "deactivated"}`)
      fetchEvents()
    } catch (error) {
      console.error("Error updating event status:", error)
      toast.error("Error updating event status")
    }
  }

  const toggleFeatured = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase.from("events").update({ is_featured: !currentStatus }).eq("id", id)
      if (error) throw error

      toast.success(`Event ${!currentStatus ? "featured" : "unfeatured"}`)
      fetchEvents()
    } catch (error) {
      console.error("Error updating featured status:", error)
      toast.error("Error updating featured status")
    }
  }

  const updateOrder = async (id: string, newOrder: number) => {
    try {
      const { error } = await supabase.from("events").update({ order_index: newOrder }).eq("id", id)
      if (error) throw error
      fetchEvents()
    } catch (error) {
      console.error("Error updating order:", error)
      toast.error("Error updating order")
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      event_date: "",
      event_time: "",
      end_date: "",
      location: "",
      file: null,
      is_featured: false,
      is_active: true,
      order_index: 0,
    })
  }

  const openEditModal = (event: Event) => {
    setEditingEvent(event)
    setFormData({
      title: event.title,
      description: event.description,
      event_date: event.event_date,
      event_time: event.event_time,
      end_date: event.end_date || "",
      location: event.location,
      file: null,
      is_featured: event.is_featured,
      is_active: event.is_active,
      order_index: event.order_index,
    })
    setShowModal(true)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading events...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/admin/dashboard" className="text-red-600 hover:text-red-700">
                ← Back to Dashboard
              </Link>
              <h1 className="text-xl font-semibold text-gray-800">Events Management</h1>
            </div>
            <button
              onClick={() => {
                resetForm()
                setEditingEvent(null)
                setShowModal(true)
              }}
              className="btn-primary flex items-center space-x-2"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Add Event</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {event.image_url && (
                <div className="relative h-48">
                  <img
                    src={event.image_url || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex space-x-1">
                    <button
                      onClick={() => toggleFeatured(event.id, event.is_featured)}
                      className={`p-1 rounded-full ${event.is_featured ? "bg-yellow-500" : "bg-gray-500"} text-white`}
                      title={event.is_featured ? "Featured" : "Not featured"}
                    >
                      {event.is_featured ? <StarIconSolid className="h-4 w-4" /> : <StarIcon className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => toggleActive(event.id, event.is_active)}
                      className={`p-1 rounded-full ${event.is_active ? "bg-green-500" : "bg-gray-500"} text-white`}
                    >
                      {event.is_active ? <EyeIcon className="h-4 w-4" /> : <EyeSlashIcon className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              )}

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{event.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      <span>{formatDate(event.event_date)}</span>
                    </div>
                    {event.event_time && <p className="text-sm text-gray-600 mb-1">Time: {event.event_time}</p>}
                    {event.location && <p className="text-sm text-gray-600 mb-2">Location: {event.location}</p>}
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => updateOrder(event.id, event.order_index - 1)}
                      disabled={index === 0}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <ArrowUpIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => updateOrder(event.id, event.order_index + 1)}
                      disabled={index === events.length - 1}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <ArrowDownIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {event.description && <p className="text-gray-600 text-sm mb-3 line-clamp-2">{event.description}</p>}

                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    {event.is_featured && (
                      <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        Featured
                      </span>
                    )}
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        event.is_active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {event.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openEditModal(event)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(event.id, event.storage_path)}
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

        {events.length === 0 && (
          <div className="text-center py-12">
            <CalendarIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No events yet</h3>
            <p className="text-gray-500">Add your first event to get started</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {editingEvent ? "Edit Event" : "Add New Event"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Image</label>
                  {editingEvent?.image_url && !formData.file && (
                    <div className="mb-3">
                      <img
                        src={editingEvent.image_url || "/placeholder.svg"}
                        alt="Current"
                        className="h-32 w-48 object-cover rounded-lg"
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
                  <p className="text-xs text-gray-500 mt-1">Optional - Upload an image for this event</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="e.g., Annual Convention 2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Describe the event..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.event_date}
                      onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Time</label>
                    <input
                      type="text"
                      value={formData.event_time}
                      onChange={(e) => setFormData({ ...formData, event_time: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., 9:00 AM - 4:00 PM"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date (Optional)</label>
                    <input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., Church Premises"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                    <input
                      type="number"
                      value={formData.order_index}
                      onChange={(e) => setFormData({ ...formData, order_index: Number.parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="is_featured"
                      checked={formData.is_featured}
                      onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                      className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                    />
                    <label htmlFor="is_featured" className="ml-2 block text-sm text-gray-700">
                      Featured Event
                    </label>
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
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false)
                      setEditingEvent(null)
                      resetForm()
                    }}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={uploading} className="btn-primary disabled:opacity-50">
                    {uploading ? "Saving..." : editingEvent ? "Update Event" : "Add Event"}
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
