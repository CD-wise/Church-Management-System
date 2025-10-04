"use client"

import { useState, useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { supabase, getStorageUrl, type GalleryImage } from "@/lib/supabase"
import { PhotoIcon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline"

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [filteredImages, setFilteredImages] = useState<GalleryImage[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [loading, setLoading] = useState(true)

  const categories = ["all", "worship", "youth", "women", "men", "children", "events", "community"]

  useEffect(() => {
    fetchImages()
  }, [])

  useEffect(() => {
    filterImages()
  }, [images, selectedCategory, searchTerm])

  const fetchImages = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Database error:", error)
        // Use fallback images if database fails
        setImages(fallbackImages)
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
      // Fallback to local images if database fails
      setImages(fallbackImages)
    } finally {
      setLoading(false)
    }
  }

  const filterImages = () => {
    let filtered = images

    if (selectedCategory !== "all") {
      filtered = filtered.filter((image) => image.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (image) =>
          image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          image.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredImages(filtered)
  }

  const fallbackImages: GalleryImage[] = [
    {
      id: "1",
      title: "Sunday Worship Service",
      description: "Our vibrant Sunday worship service",
      image_url: "/images/gallery/galley1.jpg",
      storage_path: "",
      category: "worship",
      created_at: "2024-01-01",
      updated_at: "2024-01-01",
    },
    {
      id: "2",
      title: "Youth Fellowship",
      description: "Young people gathering for fellowship",
      image_url: "/images/gallery/galley2.jpg",
      storage_path: "",
      category: "youth",
      created_at: "2024-01-02",
      updated_at: "2024-01-02",
    },
    {
      id: "3",
      title: "Church Event",
      description: "Special church celebration",
      image_url: "/images/gallery/galley3.jpg",
      storage_path: "",
      category: "events",
      created_at: "2024-01-03",
      updated_at: "2024-01-03",
    },
    {
      id: "4",
      title: "Prayer and Devotion",
      description: "Members in prayer and devotion",
      image_url: "/images/gallery/devotion.jpg",
      storage_path: "",
      category: "worship",
      created_at: "2024-01-04",
      updated_at: "2024-01-04",
    },
    {
      id: "5",
      title: "Unleashed Conference",
      description: "Annual Unleashed conference",
      image_url: "/images/gallery/unleashed.jpeg",
      storage_path: "",
      category: "events",
      created_at: "2024-01-05",
      updated_at: "2024-01-05",
    },
    {
      id: "6",
      title: "Vision 2028",
      description: "Vision 2028 launch event",
      image_url: "/images/gallery/vision2028.jpeg",
      storage_path: "",
      category: "events",
      created_at: "2024-01-06",
      updated_at: "2024-01-06",
    },
  ]

  const displayImages =
    filteredImages.length > 0
      ? filteredImages
      : fallbackImages.filter((img) => {
          if (selectedCategory !== "all" && img.category !== selectedCategory) return false
          if (
            searchTerm &&
            !img.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !img.description.toLowerCase().includes(searchTerm.toLowerCase())
          )
            return false
          return true
        })

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <PhotoIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Church Gallery</h1>
          <p className="text-xl">Capturing moments of faith, fellowship, and God's faithfulness in our church family</p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search images..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-red-600 text-white"
                      : "bg-white text-gray-700 hover:bg-red-50 hover:text-red-600"
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
          ) : displayImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayImages.map((image) => (
                <div
                  key={image.id}
                  className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative aspect-square">
                    <img
                      src={image.image_url || "/placeholder.svg"}
                      alt={image.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/placeholder.svg?height=400&width=400"
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                      <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="font-semibold text-lg mb-1">{image.title}</h3>
                        <p className="text-sm">{image.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <PhotoIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No images found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full bg-white rounded-lg overflow-hidden">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>

            <button
              onClick={() => {
                const link = document.createElement("a")
                link.href = selectedImage.image_url || ""
                link.download = `${selectedImage.title.replace(/\s+/g, "_")}.jpg`
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
              }}
              className="absolute top-4 right-16 z-10 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition-colors"
              title="Download Image"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="md:w-2/3">
                <img
                  src={selectedImage.image_url || "/placeholder.svg"}
                  alt={selectedImage.title}
                  className="w-full h-64 md:h-96 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/placeholder.svg?height=400&width=600"
                  }}
                />
              </div>

              <div className="md:w-1/3 p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">{selectedImage.title}</h2>
                <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full">{selectedImage.category}</span>
                  <span>{new Date(selectedImage.created_at).toLocaleDateString()}</span>
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => {
                      const link = document.createElement("a")
                      link.href = selectedImage.image_url || ""
                      link.download = `${selectedImage.title.replace(/\s+/g, "_")}.jpg`
                      document.body.appendChild(link)
                      link.click()
                      document.body.removeChild(link)
                    }}
                    className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span>Download Image</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
