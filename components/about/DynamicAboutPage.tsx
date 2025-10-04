"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { BookOpenIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"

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

interface DynamicAboutPageProps {
  pageSlug: string
  fallbackContent?: React.ReactNode
}

export default function DynamicAboutPage({ pageSlug, fallbackContent }: DynamicAboutPageProps) {
  const [pageData, setPageData] = useState<AboutPage | null>(null)
  const [sections, setSections] = useState<AboutPageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPageData()
  }, [pageSlug])

  const fetchPageData = async () => {
    try {
      // Fetch page data
      const { data: pageData, error: pageError } = await supabase
        .from("about_pages")
        .select("*")
        .eq("page_slug", pageSlug)
        .eq("is_published", true)
        .single()

      if (pageError && pageError.code !== "PGRST116") {
        throw pageError
      }

      if (pageData) {
        setPageData(pageData)

        // Fetch page sections
        const { data: sectionsData, error: sectionsError } = await supabase
          .from("about_page_sections")
          .select("*")
          .eq("page_id", pageData.id)
          .eq("is_visible", true)
          .order("section_order")

        if (sectionsError) throw sectionsError
        setSections(sectionsData || [])
      }
    } catch (error) {
      console.error("Error fetching page data:", error)
      setError("Failed to load page content")
    } finally {
      setLoading(false)
    }
  }

  const renderSection = (section: AboutPageSection) => {
    switch (section.section_type) {
      case "hero":
        return (
          <section key={section.id} className="hero-gradient text-white py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <BookOpenIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{section.title}</h1>
              <p className="text-xl">{section.content}</p>
            </div>
          </section>
        )

      case "content":
        return (
          <section key={section.id} className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              <div className="card">
                <div className="prose prose-lg max-w-none">
                  <div
                    className="text-gray-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: section.content?.replace(/\n/g, "<br>") || "" }}
                  />
                </div>
              </div>
            </div>
          </section>
        )

      case "gallery":
        return (
          <section key={section.id} className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {section.image_url && (
                  <div className="card">
                    <img
                      src={section.image_url || "/placeholder.svg"}
                      alt={section.title || "Gallery image"}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                    {section.content && <p className="text-gray-600">{section.content}</p>}
                  </div>
                )}
              </div>
            </div>
          </section>
        )

      case "timeline":
        return (
          <section key={section.id} className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              <div className="card">
                <div
                  className="text-gray-600 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: section.content?.replace(/\n/g, "<br>") || "" }}
                />
                {section.image_url && (
                  <img
                    src={section.image_url || "/placeholder.svg"}
                    alt={section.title || "Timeline image"}
                    className="w-full h-64 object-cover rounded-lg mt-4"
                  />
                )}
              </div>
            </div>
          </section>
        )

      case "leadership":
        return (
          <section key={section.id} className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              <div className="card text-center">
                {section.image_url && (
                  <img
                    src={section.image_url || "/placeholder.svg"}
                    alt={section.title || "Leadership"}
                    className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                  />
                )}
                <div
                  className="text-gray-600 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: section.content?.replace(/\n/g, "<br>") || "" }}
                />
              </div>
            </div>
          </section>
        )

      case "stats":
        return (
          <section key={section.id} className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              <div
                className="text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: section.content?.replace(/\n/g, "<br>") || "" }}
              />
            </div>
          </section>
        )

      default:
        return (
          <section key={section.id} className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              <div className="card">
                <div
                  className="text-gray-600 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: section.content?.replace(/\n/g, "<br>") || "" }}
                />
                {section.image_url && (
                  <img
                    src={section.image_url || "/placeholder.svg"}
                    alt={section.title || "Section image"}
                    className="w-full h-64 object-cover rounded-lg mt-4"
                  />
                )}
              </div>
            </div>
          </section>
        )
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading page content...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !pageData) {
    // Show fallback content if available, otherwise show error
    if (fallbackContent) {
      return <>{fallbackContent}</>
    }

    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h1>
            <p className="text-gray-600">The requested page content is not available.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Default Hero Section if no hero section in database */}
      {!sections.some((s) => s.section_type === "hero") && (
        <section className="hero-gradient text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <BookOpenIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{pageData.hero_title || pageData.title}</h1>
            <p className="text-xl">{pageData.hero_subtitle || "Learn more about our church and faith"}</p>
          </div>
        </section>
      )}

      {/* Dynamic Sections */}
      {sections.map(renderSection)}

      {/* Show message if no sections */}
      {sections.length === 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{pageData.title}</h2>
            <p className="text-gray-600">Content for this page is being updated. Please check back soon.</p>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}
