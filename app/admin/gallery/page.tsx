"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  PhotoIcon,
  PlusIcon,
  TrashIcon,
  ArrowRightOnRectangleIcon,
  CloudArrowUpIcon,
} from "@heroicons/react/24/outline"
import { supabase, uploadImage, deleteImage, getStorageUrl, type GalleryImage } from "@/lib/supabase"
import toast from "react-hot-toast"

export default function AdminGalleryPage() {
  const { user, logout, isAdmin } = useAuth()
  const router = useRouter()
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadMode, setUploadMode] = useState<"single" | "bulk">("single")
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    category: "worship",
    file: null as File | null,
    files: [] as File[],
    bulkDescription: "",
  })

  const categories = ["worship", "youth", "women", "men", "children", "events", "community"]

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push("/admin")
      return
    }
    fetchImages()
  }, [user, isAdmin, router])

  const fetchImages = async () => {
    try {
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Database error:", error)
        toast.error("Error loading images from database")
        return
      }

      // Convert storage paths to public URLs
      const imagesWithUrls = (data || []).map((image) => ({
        ...image,
        image_url: image.storage_path ? getStorageUrl(image.storage_path) : image.image_url,
      }))

      setImages(imagesWithUrls)
    } catch (error) {
      console.error("Error fetching images:", error)
      toast.error("Error loading images")
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()

    if (uploadMode === "single") {
      if (!uploadForm.file) {
        toast.error("Please select a file")
        return
      }
    } else {
      if (uploadForm.files.length === 0) {
        toast.error("Please select at least one file")
        return
      }
    }

    setUploading(true)
    try {
      if (uploadMode === "single") {
        // Single upload logic
        const fileExt = uploadForm.file!.name.split(".").pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `gallery/${fileName}`

        await uploadImage(uploadForm.file!, filePath)

        const { error } = await supabase.from("gallery_images").insert([
          {
            title: uploadForm.title,
            description: uploadForm.description,
            category: uploadForm.category,
            storage_path: filePath,
            image_url: getStorageUrl(filePath),
            uploaded_by: user?.id,
          },
        ])

        if (error) {
          console.error("Database insert error:", error)
          throw new Error("Failed to save image information to database")
        }

        toast.success("Image uploaded successfully!")
      } else {
        // Bulk upload logic
        const uploadPromises = uploadForm.files.map(async (file) => {
          const fileExt = file.name.split(".").pop()
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
          const filePath = `gallery/${fileName}`

          await uploadImage(file, filePath)

          return {
            title: uploadForm.title || file.name.split(".")[0].replace(/[-_]/g, " "),
            description: uploadForm.bulkDescription,
            category: uploadForm.category,
            storage_path: filePath,
            image_url: getStorageUrl(filePath),
            uploaded_by: user?.id,
          }
        })

        const imageData = await Promise.all(uploadPromises)

        const { error } = await supabase.from("gallery_images").insert(imageData)
        if (error) {
          console.error("Database insert error:", error)
          throw new Error("Failed to save images information to database")
        }

        toast.success(`${uploadForm.files.length} images uploaded successfully!`)
      }

      setShowUploadModal(false)
      setUploadForm({ title: "", description: "", category: "worship", file: null, files: [], bulkDescription: "" })
      setUploadMode("single")
      fetchImages()
    } catch (error) {
      console.error("Error uploading image(s):", error)
      toast.error(error instanceof Error ? error.message : "Error uploading image(s)")
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (image: GalleryImage) => {
    if (!confirm("Are you sure you want to delete this image?")) return

    try {
      // Delete from storage if it has a storage path
      if (image.storage_path) {
        await deleteImage(image.storage_path)
      }

      // Delete from database
      const { error } = await supabase.from("gallery_images").delete().eq("id", image.id)

      if (error) {
        console.error("Database delete error:", error)
        throw new Error("Failed to delete image from database")
      }

      toast.success("Image deleted successfully!")
      fetchImages()
    } catch (error) {
      console.error("Error deleting image:", error)
      toast.error(error instanceof Error ? error.message : "Error deleting image")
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
          <p className="text-gray-600">Loading gallery...</p>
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
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Gallery Management</h1>
                <p className="text-sm text-gray-600">Upload and manage church gallery images</p>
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
        {/* Actions Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Gallery Images ({images.length})</h2>
          <button onClick={() => setShowUploadModal(true)} className="btn-primary flex items-center space-x-2">
            <PlusIcon className="h-5 w-5" />
            <span>Upload Image</span>
          </button>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((image) => (
            <div key={image.id} className="card overflow-hidden">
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
                <div className="absolute top-2 right-2">
                  <button
                    onClick={() => handleDelete(image)}
                    className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-1">{image.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{image.description}</p>
                <span className="inline-block bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <div className="text-center py-20">
            <PhotoIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No images uploaded yet</h3>
            <p className="text-gray-500 mb-4">Start building your church gallery by uploading images</p>
            <button onClick={() => setShowUploadModal(true)} className="btn-primary">
              Upload First Image
            </button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">Upload Images</h3>
                <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              {/* Upload mode toggle */}
              <div className="mb-6">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setUploadMode("single")}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      uploadMode === "single" ? "bg-white text-red-600 shadow-sm" : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    Single Upload
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadMode("bulk")}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      uploadMode === "bulk" ? "bg-white text-red-600 shadow-sm" : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    Bulk Upload
                  </button>
                </div>
              </div>

              <form onSubmit={handleUpload} className="space-y-4">
                {uploadMode === "single" ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Image File *</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setUploadForm((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                      <input
                        type="text"
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                      <textarea
                        value={uploadForm.description}
                        onChange={(e) => setUploadForm((prev) => ({ ...prev, description: e.target.value }))}
                        required
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Multiple Images *</label>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) =>
                          setUploadForm((prev) => ({ ...prev, files: Array.from(e.target.files || []) }))
                        }
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple images</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Default Title (Optional)</label>
                      <input
                        type="text"
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Leave empty to use filename"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">If empty, filenames will be used as titles</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description for All Images</label>
                      <textarea
                        value={uploadForm.bulkDescription}
                        onChange={(e) => setUploadForm((prev) => ({ ...prev, bulkDescription: e.target.value }))}
                        rows={3}
                        placeholder="This description will be applied to all uploaded images"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                      />
                    </div>

                    {uploadForm.files.length > 0 && (
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Selected Files ({uploadForm.files.length}):
                        </p>
                        <div className="max-h-32 overflow-y-auto space-y-1">
                          {uploadForm.files.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between text-xs text-gray-600 bg-white p-2 rounded"
                            >
                              <span className="truncate flex-1">{file.name}</span>
                              <span className="ml-2 text-gray-400">{(file.size / 1024 / 1024).toFixed(1)}MB</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={uploadForm.category}
                    onChange={(e) => setUploadForm((prev) => ({ ...prev, category: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <CloudArrowUpIcon className="h-4 w-4" />
                        <span>
                          {uploadMode === "single" ? "Upload Image" : `Upload ${uploadForm.files.length} Images`}
                        </span>
                      </>
                    )}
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
