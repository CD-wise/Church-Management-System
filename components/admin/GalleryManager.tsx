"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { PhotoIcon, PlusIcon, TrashIcon, FunnelIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

interface GalleryImage {
  id: string
  title: string
  description: string
  category: string
  image_url: string
  storage_path: string
  status: string
  created_at: string
  updated_at: string
}

const categories = ["worship", "youth", "women", "men", "children", "events", "community", "all"]

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [filteredImages, setFilteredImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "worship",
    files: [] as File[],
  })

  useEffect(() => {
    fetchImages()
  }, [])

  useEffect(() => {
    let filtered = images

    if (selectedCategory !== "all") {
      filtered = filtered.filter((img) => img.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (img) =>
          img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          img.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredImages(filtered)
  }, [images, selectedCategory, searchTerm])

  const fetchImages = async () => {
    try {
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      setImages(data || [])
    } catch (error) {
      console.error("Error fetching gallery images:", error)
      toast.error("Error loading gallery images")
    } finally {
      setLoading(false)
    }
  }

  const uploadImages = async (files: File[]): Promise<void> => {
    const uploadPromises = files.map(async (file) => {
      const fileExt = file.name.split(".").pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `gallery/${fileName}`

      const { error: uploadError } = await supabase.storage.from("gallery-images").upload(filePath, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from("gallery-images").getPublicUrl(filePath)

      return {
        title: formData.title || file.name.split(".")[0],
        description: formData.description,
        category: formData.category,
        image_url: data.publicUrl,
        storage_path: filePath,
        status: "active",
      }
    })

    const imageData = await Promise.all(uploadPromises)

    const { error } = await supabase.from("gallery_images").insert(imageData)
    if (error) throw error
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.files.length === 0) {
      toast.error("Please select at least one image")
      return
    }

    setUploading(true)
    try {
      await uploadImages(formData.files)
      toast.success(`${formData.files.length} image(s) uploaded successfully!`)
      setShowModal(false)
      setFormData({ title: "", description: "", category: "worship", files: [] })
      fetchImages()
    } catch (error) {
      console.error("Error uploading images:", error)
      toast.error("Error uploading images")
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (image: GalleryImage) => {
    if (!confirm("Are you sure you want to delete this image?")) return

    try {
      // Delete from storage
      if (image.storage_path) {
        await supabase.storage.from("gallery-images").remove([image.storage_path])
      }

      // Delete from database
      const { error } = await supabase.from("gallery_images").delete().eq("id", image.id)
      if (error) throw error

      toast.success("Image deleted successfully!")
      fetchImages()
    } catch (error) {
      console.error("Error deleting image:", error)
      toast.error("Error deleting image")
    }
  }

  const handleBulkDelete = async () => {
    const selectedImages = filteredImages.filter(
      (img) => (document.getElementById(`image-${img.id}`) as HTMLInputElement)?.checked,
    )

    if (selectedImages.length === 0) {
      toast.error("Please select images to delete")
      return
    }

    if (!confirm(`Are you sure you want to delete ${selectedImages.length} image(s)?`)) return

    try {
      // Delete from storage
      const storagePaths = selectedImages.map((img) => img.storage_path).filter(Boolean)
      if (storagePaths.length > 0) {
        await supabase.storage.from("gallery-images").remove(storagePaths)
      }

      // Delete from database
      const imageIds = selectedImages.map((img) => img.id)
      const { error } = await supabase.from("gallery_images").delete().in("id", imageIds)
      if (error) throw error

      toast.success(`${selectedImages.length} image(s) deleted successfully!`)
      fetchImages()
    } catch (error) {
      console.error("Error deleting images:", error)
      toast.error("Error deleting images")
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading gallery...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Gallery Management</h3>
          <p className="text-gray-600">Upload and organize gallery images for homepage and gallery page</p>
        </div>
        <button
          onClick={() => {
            setFormData({ title: "", description: "", category: "worship", files: [] })
            setShowModal(true)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Upload Images</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center space-x-2">
          <FunnelIcon className="h-5 w-5 text-gray-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search images..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>

        {filteredImages.length > 0 && (
          <button
            onClick={handleBulkDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
          >
            <TrashIcon className="h-4 w-4" />
            <span>Delete Selected</span>
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="flex items-center space-x-6 text-sm text-gray-600">
        <span>Total: {images.length} images</span>
        <span>Filtered: {filteredImages.length} images</span>
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredImages.map((image) => (
          <div key={image.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="relative aspect-square">
              <img
                src={image.image_url || "/placeholder.svg"}
                alt={image.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=300&width=300"
                }}
              />
              <div className="absolute top-2 left-2">
                <input
                  type="checkbox"
                  id={`image-${image.id}`}
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
              </div>
              <div className="absolute top-2 right-2">
                <button
                  onClick={() => handleDelete(image)}
                  className="bg-red-600 text-white p-1.5 rounded-full hover:bg-red-700 transition-colors"
                >
                  <TrashIcon className="h-3 w-3" />
                </button>
              </div>
            </div>
            <div className="p-3">
              <h4 className="font-medium text-gray-800 text-sm mb-1 truncate">{image.title}</h4>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">{image.description}</p>
              <span className="inline-block bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">
                {image.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredImages.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <PhotoIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h4 className="text-lg font-semibold text-gray-600 mb-2">
            {images.length === 0 ? "No images uploaded yet" : "No images match your filters"}
          </h4>
          <p className="text-gray-500 mb-4">
            {images.length === 0
              ? "Start building your church gallery by uploading images"
              : "Try adjusting your search or category filter"}
          </p>
          {images.length === 0 && (
            <button
              onClick={() => {
                setFormData({ title: "", description: "", category: "worship", files: [] })
                setShowModal(true)
              }}
              className="btn-primary"
            >
              Upload First Images
            </button>
          )}
        </div>
      )}

      {/* Upload Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">Upload Gallery Images</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Images *</label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setFormData((prev) => ({ ...prev, files: Array.from(e.target.files || []) }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">You can select multiple images at once</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Default Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="Leave empty to use filename"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    placeholder="Optional description for all images"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    {categories.slice(0, -1).map((category) => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {formData.files.length > 0 && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-gray-700 mb-2">Selected Files ({formData.files.length}):</p>
                    <div className="space-y-1">
                      {formData.files.slice(0, 5).map((file, index) => (
                        <p key={index} className="text-xs text-gray-600 truncate">
                          {file.name}
                        </p>
                      ))}
                      {formData.files.length > 5 && (
                        <p className="text-xs text-gray-500">...and {formData.files.length - 5} more</p>
                      )}
                    </div>
                  </div>
                )}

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
                    {uploading ? "Uploading..." : `Upload ${formData.files.length} Image(s)`}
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
