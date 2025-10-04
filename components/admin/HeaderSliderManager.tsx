"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  PhotoIcon,
  PlusIcon,
  TrashIcon,
  PencilIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

interface HeaderSlide {
  id: string
  title: string
  subtitle: string
  image_url: string
  storage_path: string
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function HeaderSliderManager() {
  const [slides, setSlides] = useState<HeaderSlide[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingSlide, setEditingSlide] = useState<HeaderSlide | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    file: null as File | null,
    order_index: 0,
    is_active: true,
  })

  useEffect(() => {
    fetchSlides()
  }, [])

  const fetchSlides = async () => {
    try {
      const { data, error } = await supabase.from("header_slides").select("*").order("order_index", { ascending: true })

      if (error) throw error
      setSlides(data || [])
    } catch (error) {
      console.error("Error fetching slides:", error)
      toast.error("Error loading slides")
    } finally {
      setLoading(false)
    }
  }

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `header-slides/${fileName}`

    const { error: uploadError } = await supabase.storage.from("header-slides").upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from("header-slides").getPublicUrl(filePath)
    return data.publicUrl
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      let imageUrl = ""
      let storagePath = ""

      if (formData.file) {
        imageUrl = await uploadImage(formData.file)
        storagePath = `header-slides/${formData.file.name}`
      }

      const slideData = {
        title: formData.title,
        subtitle: formData.subtitle,
        ...(imageUrl && { image_url: imageUrl, storage_path: storagePath }),
        order_index: formData.order_index,
        is_active: formData.is_active,
      }

      if (editingSlide) {
        const { error } = await supabase.from("header_slides").update(slideData).eq("id", editingSlide.id)
        if (error) throw error
        toast.success("Slide updated successfully!")
      } else {
        const { error } = await supabase.from("header_slides").insert([slideData])
        if (error) throw error
        toast.success("Slide added successfully!")
      }

      setShowModal(false)
      setEditingSlide(null)
      setFormData({ title: "", subtitle: "", file: null, order_index: 0, is_active: true })
      fetchSlides()
    } catch (error) {
      console.error("Error saving slide:", error)
      toast.error("Error saving slide")
    } finally {
      setUploading(false)
    }
  }

  const handleEdit = (slide: HeaderSlide) => {
    setEditingSlide(slide)
    setFormData({
      title: slide.title,
      subtitle: slide.subtitle,
      file: null,
      order_index: slide.order_index,
      is_active: slide.is_active,
    })
    setShowModal(true)
  }

  const handleDelete = async (slide: HeaderSlide) => {
    if (!confirm("Are you sure you want to delete this slide?")) return

    try {
      // Delete from storage if exists
      if (slide.storage_path) {
        await supabase.storage.from("header-slides").remove([slide.storage_path])
      }

      // Delete from database
      const { error } = await supabase.from("header_slides").delete().eq("id", slide.id)
      if (error) throw error

      toast.success("Slide deleted successfully!")
      fetchSlides()
    } catch (error) {
      console.error("Error deleting slide:", error)
      toast.error("Error deleting slide")
    }
  }

  const toggleActive = async (slide: HeaderSlide) => {
    try {
      const { error } = await supabase.from("header_slides").update({ is_active: !slide.is_active }).eq("id", slide.id)

      if (error) throw error
      toast.success(`Slide ${!slide.is_active ? "activated" : "deactivated"}`)
      fetchSlides()
    } catch (error) {
      console.error("Error toggling slide:", error)
      toast.error("Error updating slide")
    }
  }

  const updateOrder = async (slideId: string, newOrder: number) => {
    try {
      const { error } = await supabase.from("header_slides").update({ order_index: newOrder }).eq("id", slideId)

      if (error) throw error
      fetchSlides()
    } catch (error) {
      console.error("Error updating order:", error)
      toast.error("Error updating slide order")
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading slides...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Header Slider Management</h3>
          <p className="text-gray-600">Manage homepage header slider images and content</p>
        </div>
        <button
          onClick={() => {
            setEditingSlide(null)
            setFormData({ title: "", subtitle: "", file: null, order_index: slides.length, is_active: true })
            setShowModal(true)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add Slide</span>
        </button>
      </div>

      {/* Slides List */}
      <div className="space-y-4">
        {slides.map((slide, index) => (
          <div key={slide.id} className="bg-gray-50 rounded-lg p-4 flex items-center space-x-4">
            <div className="flex-shrink-0">
              <img
                src={slide.image_url || "/placeholder.svg?height=80&width=120"}
                alt={slide.title}
                className="w-20 h-12 object-cover rounded"
              />
            </div>

            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">{slide.title}</h4>
              <p className="text-sm text-gray-600">{slide.subtitle}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-gray-500">Order: {slide.order_index}</span>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    slide.is_active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {slide.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Order Controls */}
              <button
                onClick={() => updateOrder(slide.id, Math.max(0, slide.order_index - 1))}
                disabled={index === 0}
                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <ArrowUpIcon className="h-4 w-4" />
              </button>
              <button
                onClick={() => updateOrder(slide.id, slide.order_index + 1)}
                disabled={index === slides.length - 1}
                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <ArrowDownIcon className="h-4 w-4" />
              </button>

              {/* Toggle Active */}
              <button
                onClick={() => toggleActive(slide)}
                className={`p-1 ${slide.is_active ? "text-green-600" : "text-gray-400"} hover:text-green-700`}
              >
                {slide.is_active ? <EyeIcon className="h-4 w-4" /> : <EyeSlashIcon className="h-4 w-4" />}
              </button>

              {/* Edit */}
              <button onClick={() => handleEdit(slide)} className="p-1 text-blue-600 hover:text-blue-700">
                <PencilIcon className="h-4 w-4" />
              </button>

              {/* Delete */}
              <button onClick={() => handleDelete(slide)} className="p-1 text-red-600 hover:text-red-700">
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        {slides.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <PhotoIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h4 className="text-lg font-semibold text-gray-600 mb-2">No slides yet</h4>
            <p className="text-gray-500 mb-4">Create your first header slide to get started</p>
            <button
              onClick={() => {
                setEditingSlide(null)
                setFormData({ title: "", subtitle: "", file: null, order_index: 0, is_active: true })
                setShowModal(true)
              }}
              className="btn-primary"
            >
              Add First Slide
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">{editingSlide ? "Edit Slide" : "Add New Slide"}</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image *</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
                    required={!editingSlide}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
                  <textarea
                    value={formData.subtitle}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subtitle: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Order</label>
                  <input
                    type="number"
                    value={formData.order_index}
                    onChange={(e) => setFormData((prev) => ({ ...prev, order_index: Number.parseInt(e.target.value) }))}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData((prev) => ({ ...prev, is_active: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
                    Active (visible on website)
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Saving..." : editingSlide ? "Update Slide" : "Add Slide"}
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
