"use client"

import { useState, useEffect } from "react"
import { Cog6ToothIcon, CheckIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

interface WebsiteSetting {
  id: string
  setting_key: string
  setting_value: string
  setting_type: string
  description: string
  updated_at: string
}

export default function WebsiteSettingsManager() {
  const [settings, setSettings] = useState<WebsiteSetting[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from("website_settings")
        .select("*")
        .order("setting_key", { ascending: true })

      if (error) throw error

      setSettings(data || [])

      // Initialize form data
      const initialData: Record<string, string> = {}
      data?.forEach((setting) => {
        initialData[setting.setting_key] = setting.setting_value || ""
      })
      setFormData(initialData)
    } catch (error) {
      console.error("Error fetching settings:", error)
      toast.error("Error loading website settings")
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const updates = Object.entries(formData).map(([key, value]) => ({
        setting_key: key,
        setting_value: value,
        updated_at: new Date().toISOString(),
      }))

      for (const update of updates) {
        const { error } = await supabase
          .from("website_settings")
          .update({ setting_value: update.setting_value, updated_at: update.updated_at })
          .eq("setting_key", update.setting_key)

        if (error) throw error
      }

      toast.success("Website settings updated successfully!")
      fetchSettings()
    } catch (error) {
      console.error("Error updating settings:", error)
      toast.error("Error updating website settings")
    } finally {
      setSaving(false)
    }
  }

  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const renderInput = (setting: WebsiteSetting) => {
    const value = formData[setting.setting_key] || ""

    switch (setting.setting_type) {
      case "email":
        return (
          <input
            type="email"
            value={value}
            onChange={(e) => handleInputChange(setting.setting_key, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder={`Enter ${setting.description.toLowerCase()}`}
          />
        )
      case "textarea":
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(setting.setting_key, e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
            placeholder={`Enter ${setting.description.toLowerCase()}`}
          />
        )
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(setting.setting_key, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder={`Enter ${setting.description.toLowerCase()}`}
          />
        )
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading website settings...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Website Settings</h3>
          <p className="text-gray-600">Control overall website functionality and global settings</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CheckIcon className="h-5 w-5" />
          <span>{saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>

      {/* Settings Form */}
      <div className="space-y-6">
        {settings.map((setting) => (
          <div key={setting.id} className="bg-gray-50 rounded-lg p-4">
            <div className="flex flex-col space-y-2">
              <label className="block text-sm font-medium text-gray-700">{setting.description}</label>
              {renderInput(setting)}
              <p className="text-xs text-gray-500">
                Setting key: <code className="bg-gray-200 px-1 rounded">{setting.setting_key}</code>
              </p>
            </div>
          </div>
        ))}

        {settings.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Cog6ToothIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h4 className="text-lg font-semibold text-gray-600 mb-2">No settings configured</h4>
            <p className="text-gray-500">Website settings will appear here once they are configured in the database</p>
          </div>
        )}
      </div>

      {/* Additional Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h4>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="font-medium text-gray-800">Clear Cache</div>
              <div className="text-sm text-gray-600">Clear website cache to reflect changes</div>
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="font-medium text-gray-800">Backup Settings</div>
              <div className="text-sm text-gray-600">Create a backup of current settings</div>
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">System Status</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Database</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Storage</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Active
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Authentication</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Enabled
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
