"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { DocumentTextIcon, PlusIcon, TrashIcon, PencilIcon, EyeIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

interface AboutPage {
  id: string
  page_slug: string
  title: string
  hero_title: string
  hero_subtitle: string
  hero_image_url: string
  content: any
  meta_description: string
  is_published: boolean
  created_at: string
  updated_at: string
}

interface AboutPageSection {
  id: string
  page_id: string
  section_type: string
  title: string
  content: string
  image_url: string
  section_order: number
  is_visible: boolean
}

const aboutPageSlugs = [
  { slug: "beliefs", name: "Beliefs" },
  { slug: "history", name: "History" },
  { slug: "leadership", name: "Leadership" },
  { slug: "mission", name: "Mission & Vision" },
  { slug: "statement-of-faith", name: "Statement of Faith" },
  { slug: "structure", name: "Church Structure" },
]

const sectionTypes = [
  { type: "hero", name: "Hero Section" },
  { type: "content", name: "Content Block" },
  { type: "gallery", name: "Image Gallery" },
  { type: "leadership", name: "Leadership Team" },
  { type: "timeline", name: "Timeline" },
  { type: "stats", name: "Statistics" },
]

export default function AboutPageManager() {
  const [pages, setPages] = useState<AboutPage[]>([])
  const [sections, setSections] = useState<AboutPageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [showPageModal, setShowPageModal] = useState(false)
  const [showSectionModal, setShowSectionModal] = useState(false)
  const [selectedPage, setSelectedPage] = useState<AboutPage | null>(null)
  const [selectedSection, setSelectedSection] = useState<AboutPageSection | null>(null)
  const [activePageId, setActivePageId] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  const [pageFormData, setPageFormData] = useState({
    page_slug: "",
    title: "",
    hero_title: "",
    hero_subtitle: "",
    hero_image_url: "",
    meta_description: "",
    is_published: true,
  })

  const [sectionFormData, setSectionFormData] = useState({
    section_type: "content",
    title: "",
    content: "",
    image_url: "",
    section_order: 0,
    is_visible: true,
    image_file: null as File | null,
  })

  useEffect(() => {
    fetchPages()
  }, [])

  useEffect(() => {
    if (activePageId) {
      fetchSections(activePageId)
    }
  }, [activePageId])

  const fetchPages = async () => {
    try {
      const { data, error } = await supabase.from("about_pages").select("*").order("page_slug")

      if (error) throw error
      setPages(data || [])
    } catch (error) {
      console.error("Error fetching about pages:", error)
      toast.error("Error loading about pages")
    } finally {
      setLoading(false)
    }
  }

  const fetchSections = async (pageId: string) => {
    try {
      const { data, error } = await supabase
        .from("about_page_sections")
        .select("*")
        .eq("page_id", pageId)
        .order("section_order")

      if (error) throw error
      setSections(data || [])
    } catch (error) {
      console.error("Error fetching page sections:", error)
      toast.error("Error loading page sections")
    }
  }

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `about/${fileName}`

    const { error: uploadError } = await supabase.storage.from("gallery-images").upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from("gallery-images").getPublicUrl(filePath)

    return data.publicUrl
  }

  const handlePageSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("User not authenticated")

      const pageData = {
        ...pageFormData,
        updated_by: user.id,
        updated_at: new Date().toISOString(),
      }

      if (selectedPage) {
        const { error } = await supabase.from("about_pages").update(pageData).eq("id", selectedPage.id)
        if (error) throw error
        toast.success("Page updated successfully!")
      } else {
        const { error } = await supabase.from("about_pages").insert([pageData])
        if (error) throw error
        toast.success("Page created successfully!")
      }

      setShowPageModal(false)
      setSelectedPage(null)
      setPageFormData({
        page_slug: "",
        title: "",
        hero_title: "",
        hero_subtitle: "",
        hero_image_url: "",
        meta_description: "",
        is_published: true,
      })
      fetchPages()
    } catch (error) {
      console.error("Error saving page:", error)
      toast.error("Error saving page")
    } finally {
      setUploading(false)
    }
  }

  const handleSectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activePageId) return

    setUploading(true)

    try {
      let imageUrl = sectionFormData.image_url

      if (sectionFormData.image_file) {
        imageUrl = await uploadImage(sectionFormData.image_file)
      }

      const sectionData = {
        page_id: activePageId,
        section_type: sectionFormData.section_type,
        title: sectionFormData.title,
        content: sectionFormData.content,
        image_url: imageUrl,
        section_order: sectionFormData.section_order,
        is_visible: sectionFormData.is_visible,
        updated_at: new Date().toISOString(),
      }

      if (selectedSection) {
        const { error } = await supabase.from("about_page_sections").update(sectionData).eq("id", selectedSection.id)
        if (error) throw error
        toast.success("Section updated successfully!")
      } else {
        const { error } = await supabase.from("about_page_sections").insert([sectionData])
        if (error) throw error
        toast.success("Section created successfully!")
      }

      setShowSectionModal(false)
      setSelectedSection(null)
      setSectionFormData({
        section_type: "content",
        title: "",
        content: "",
        image_url: "",
        section_order: 0,
        is_visible: true,
        image_file: null,
      })
      fetchSections(activePageId)
    } catch (error) {
      console.error("Error saving section:", error)
      toast.error("Error saving section")
    } finally {
      setUploading(false)
    }
  }

  const handleDeletePage = async (page: AboutPage) => {
    if (!confirm(`Are you sure you want to delete the ${page.title} page?`)) return

    try {
      const { error } = await supabase.from("about_pages").delete().eq("id", page.id)
      if (error) throw error

      toast.success("Page deleted successfully!")
      fetchPages()
      if (activePageId === page.id) {
        setActivePageId(null)
        setSections([])
      }
    } catch (error) {
      console.error("Error deleting page:", error)
      toast.error("Error deleting page")
    }
  }

  const handleDeleteSection = async (section: AboutPageSection) => {
    if (!confirm("Are you sure you want to delete this section?")) return

    try {
      const { error } = await supabase.from("about_page_sections").delete().eq("id", section.id)
      if (error) throw error

      toast.success("Section deleted successfully!")
      fetchSections(activePageId!)
    } catch (error) {
      console.error("Error deleting section:", error)
      toast.error("Error deleting section")
    }
  }

  const togglePagePublished = async (page: AboutPage) => {
    try {
      const { error } = await supabase
        .from("about_pages")
        .update({ is_published: !page.is_published })
        .eq("id", page.id)
      if (error) throw error

      toast.success(`Page ${!page.is_published ? "published" : "unpublished"} successfully!`)
      fetchPages()
    } catch (error) {
      console.error("Error updating page status:", error)
      toast.error("Error updating page status")
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading about pages...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">About Pages Management</h3>
          <p className="text-gray-600">Manage content for all About section pages</p>
        </div>
        <button
          onClick={() => {
            setSelectedPage(null)
            setPageFormData({
              page_slug: "",
              title: "",
              hero_title: "",
              hero_subtitle: "",
              hero_image_url: "",
              meta_description: "",
              is_published: true,
            })
            setShowPageModal(true)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Create Page</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pages List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h4 className="font-semibold text-gray-800">About Pages</h4>
          </div>
          <div className="divide-y divide-gray-200">
            {pages.map((page) => (
              <div
                key={page.id}
                className={`p-4 cursor-pointer hover:bg-gray-50 ${
                  activePageId === page.id ? "bg-red-50 border-l-4 border-red-500" : ""
                }`}
                onClick={() => setActivePageId(page.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-800">{page.title}</h5>
                    <p className="text-sm text-gray-600">/{page.page_slug}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs ${
                          page.is_published ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {page.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        togglePagePublished(page)
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedPage(page)
                        setPageFormData({
                          page_slug: page.page_slug,
                          title: page.title,
                          hero_title: page.hero_title || "",
                          hero_subtitle: page.hero_subtitle || "",
                          hero_image_url: page.hero_image_url || "",
                          meta_description: page.meta_description || "",
                          is_published: page.is_published,
                        })
                        setShowPageModal(true)
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeletePage(page)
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
          {pages.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <DocumentTextIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>No about pages created yet</p>
            </div>
          )}
        </div>

        {/* Page Sections */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h4 className="font-semibold text-gray-800">{activePageId ? "Page Sections" : "Select a page"}</h4>
            {activePageId && (
              <button
                onClick={() => {
                  setSelectedSection(null)
                  setSectionFormData({
                    section_type: "content",
                    title: "",
                    content: "",
                    image_url: "",
                    section_order: sections.length,
                    is_visible: true,
                    image_file: null,
                  })
                  setShowSectionModal(true)
                }}
                className="btn-secondary text-sm flex items-center space-x-1"
              >
                <PlusIcon className="h-4 w-4" />
                <span>Add Section</span>
              </button>
            )}
          </div>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {sections.map((section) => (
              <div key={section.id} className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-800">{section.title || "Untitled Section"}</h5>
                    <p className="text-sm text-gray-600 capitalize">{section.section_type}</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{section.content}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        setSelectedSection(section)
                        setSectionFormData({
                          section_type: section.section_type,
                          title: section.title || "",
                          content: section.content || "",
                          image_url: section.image_url || "",
                          section_order: section.section_order,
                          is_visible: section.is_visible,
                          image_file: null,
                        })
                        setShowSectionModal(true)
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDeleteSection(section)} className="text-red-400 hover:text-red-600">
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!activePageId && (
            <div className="p-8 text-center text-gray-500">
              <DocumentTextIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>Select a page to manage its sections</p>
            </div>
          )}
          {activePageId && sections.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <DocumentTextIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>No sections created for this page</p>
            </div>
          )}
        </div>
      </div>

      {/* Page Modal */}
      {showPageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">{selectedPage ? "Edit Page" : "Create Page"}</h3>
                <button onClick={() => setShowPageModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handlePageSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Slug *</label>
                  <select
                    value={pageFormData.page_slug}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, page_slug: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="">Select page type</option>
                    {aboutPageSlugs.map((page) => (
                      <option key={page.slug} value={page.slug}>
                        {page.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Title *</label>
                  <input
                    type="text"
                    value={pageFormData.title}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, title: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hero Title</label>
                  <input
                    type="text"
                    value={pageFormData.hero_title}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, hero_title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hero Subtitle</label>
                  <textarea
                    value={pageFormData.hero_subtitle}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, hero_subtitle: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hero Image URL</label>
                  <input
                    type="url"
                    value={pageFormData.hero_image_url}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, hero_image_url: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                  <textarea
                    value={pageFormData.meta_description}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, meta_description: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_published"
                    checked={pageFormData.is_published}
                    onChange={(e) => setPageFormData((prev) => ({ ...prev, is_published: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_published" className="ml-2 text-sm text-gray-700">
                    Publish page
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowPageModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Saving..." : selectedPage ? "Update Page" : "Create Page"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Section Modal */}
      {showSectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {selectedSection ? "Edit Section" : "Add Section"}
                </h3>
                <button onClick={() => setShowSectionModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSectionSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Section Type *</label>
                  <select
                    value={sectionFormData.section_type}
                    onChange={(e) => setSectionFormData((prev) => ({ ...prev, section_type: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    {sectionTypes.map((type) => (
                      <option key={type.type} value={type.type}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
                  <input
                    type="text"
                    value={sectionFormData.title}
                    onChange={(e) => setSectionFormData((prev) => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                  <textarea
                    value={sectionFormData.content}
                    onChange={(e) => setSectionFormData((prev) => ({ ...prev, content: e.target.value }))}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setSectionFormData((prev) => ({ ...prev, image_file: e.target.files?.[0] || null }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                  {sectionFormData.image_url && (
                    <p className="text-xs text-gray-500 mt-1">Current image will be replaced if new file is selected</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Section Order</label>
                  <input
                    type="number"
                    value={sectionFormData.section_order}
                    onChange={(e) =>
                      setSectionFormData((prev) => ({ ...prev, section_order: Number.parseInt(e.target.value) || 0 }))
                    }
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_visible"
                    checked={sectionFormData.is_visible}
                    onChange={(e) => setSectionFormData((prev) => ({ ...prev, is_visible: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_visible" className="ml-2 text-sm text-gray-700">
                    Show section on page
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowSectionModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Saving..." : selectedSection ? "Update Section" : "Add Section"}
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
