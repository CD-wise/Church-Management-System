"use client"

import { useState } from "react"
import AdminLayout from "@/components/admin/AdminLayout"
import {
  PhotoIcon,
  RectangleStackIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline"
import HeaderSliderManager from "@/components/admin/HeaderSliderManager"
import GalleryManager from "@/components/admin/GalleryManager"
import WebsiteSettingsManager from "@/components/admin/WebsiteSettingsManager"
import AboutPageManager from "@/components/admin/AboutPageManager"
import MinistriesPageManager from "@/components/admin/MinistriesPageManager"

export default function AdminContentPage() {
  const [activeTab, setActiveTab] = useState("header-slider")

  const contentSections = [
    {
      id: "header-slider",
      name: "Header Slider",
      icon: RectangleStackIcon,
      description: "Manage homepage header slider images and content",
    },
    {
      id: "gallery",
      name: "Gallery Management",
      icon: PhotoIcon,
      description: "Upload and organize gallery images for homepage and gallery page",
    },
    {
      id: "about-pages",
      name: "About Pages",
      icon: DocumentTextIcon,
      description: "Manage content for all About section pages and sections",
    },
    {
      id: "ministries",
      name: "Ministries",
      icon: UserGroupIcon,
      description: "Manage ministry pages, programs, activities, and leadership",
    },
    {
      id: "settings",
      name: "Website Settings",
      icon: Cog6ToothIcon,
      description: "Control overall website functionality and settings",
    },
  ]

  return (
    <AdminLayout
      title="Content Management"
      subtitle="Manage website content, images, and settings"
      backLink="/admin/dashboard"
      backText="Back to Dashboard"
    >
      <div className="space-y-6">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {contentSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === section.id
                    ? "border-red-500 text-red-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <section.icon className="h-5 w-5" />
                <span>{section.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {activeTab === "header-slider" && <HeaderSliderManager />}
          {activeTab === "gallery" && <GalleryManager />}
          {activeTab === "about-pages" && <AboutPageManager />}
          {activeTab === "ministries" && <MinistriesPageManager />}
          {activeTab === "settings" && <WebsiteSettingsManager />}
        </div>
      </div>
    </AdminLayout>
  )
}
