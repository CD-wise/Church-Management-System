"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  PresentationChartBarIcon,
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

interface MinistryCard {
  id: string
  title: string
  description: string
  image_url: string | null
  storage_path: string | null
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function MinistryCardsManager() {
  const [cards, setCards] = useState<MinistryCard[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingCard, setEditingCard] = useState<MinistryCard | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null as File | null,
    order_index: 0,
    is_active: true,
  })

  useEffect(() => {
    fetchCards()
  }, [])

  const fetchCards = async () => {
    try {
      const { data, error } = await supabase
        .from("ministry_cards")
        .select("*")
        .order("order_index", { ascending: true })

      if (error) throw error
      setCards(data || [])
    } catch (error) {
      console.error("Error fetching ministry cards:", error)
      toast.error("Error loading ministry cards")
    } finally {
      setLoading(false)
    }
  }

  const uploadImage = async (file: File): Promise<{ url: string; path: string }> => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `ministry-cards/${fileName}`

    const { error: uploadError } = await supabase.storage.from("ministry-cards").upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from("ministry-cards").getPublicUrl(filePath)
    return { url: data.publicUrl, path: filePath }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      let imageUrl = ""
      let storagePath = ""

      if (formData.file) {
        const { url, path } = await uploadImage(formData.file)
        imageUrl = url
        storagePath = path
      }

      const cardData = {
        title: formData.title,
        description: formData.description,
        ...(imageUrl && { image_url: imageUrl, storage_path: storagePath }),
        order_index: formData.order_index,
        is_active: formData.is_active,
      }

      if (editingCard) {
        const { error } = await supabase.from("ministry_cards").update(cardData).eq("id", editingCard.id)
        if (error) throw error
        toast.success("Ministry card updated successfully!")
      } else {
        const { error } = await supabase.from("ministry_cards").insert([cardData])
        if (error) throw error
        toast.success("Ministry card added successfully!")
      }

      setShowModal(false)
      setEditingCard(null)
      setFormData({ title: "", description: "", file: null, order_index: 0, is_active: true })
      fetchCards()
    } catch (error) {
      console.error("Error saving ministry card:", error)
      toast.error("Error saving ministry card")
    } finally {
      setUploading(false)
    }
  }

  const handleEdit = (card: MinistryCard) => {
    setEditingCard(card)
    setFormData({
      title: card.title,
      description: card.description,
      file: null,
      order_index: card.order_index,
      is_active: card.is_active,
    })
    setShowModal(true)
  }

  const handleDelete = async (card: MinistryCard) => {
    if (!confirm("Are you sure you want to delete this ministry card?")) return

    try {
      // Delete from storage if exists
      if (card.storage_path) {
        await supabase.storage.from("ministry-cards").remove([card.storage_path])
      }

      // Delete from database
      const { error } = await supabase.from("ministry_cards").delete().eq("id", card.id)
      if (error) throw error

      toast.success("Ministry card deleted successfully!")
      fetchCards()
    } catch (error) {
      console.error("Error deleting ministry card:", error)
      toast.error("Error deleting ministry card")
    }
  }

  const toggleActive = async (card: MinistryCard) => {
    try {
      const { error } = await supabase.from("ministry_cards").update({ is_active: !card.is_active }).eq("id", card.id)

      if (error) throw error
      toast.success(`Ministry card ${!card.is_active ? "activated" : "deactivated"}`)
      fetchCards()
    } catch (error) {
      console.error("Error toggling ministry card:", error)
      toast.error("Error updating ministry card")
    }
  }

  const updateOrder = async (cardId: string, newOrder: number) => {
    try {
      const { error } = await supabase.from("ministry_cards").update({ order_index: newOrder }).eq("id", cardId)

      if (error) throw error
      fetchCards()
    } catch (error) {
      console.error("Error updating order:", error)
      toast.error("Error updating card order")
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading ministry cards...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Ministry Cards Management</h3>
          <p className="text-gray-600">Create and edit ministry cards with images and descriptions</p>
        </div>
        <button
          onClick={() => {
            setEditingCard(null)
            setFormData({ title: "", description: "", file: null, order_index: cards.length, is_active: true })
            setShowModal(true)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add Ministry Card</span>
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <div key={card.id} className="bg-gray-50 rounded-lg p-4 space-y-4">
            {/* Card Image */}
            {card.image_url && (
              <div className="aspect-video rounded-lg overflow-hidden">
                <img
                  src={card.image_url || "/placeholder.svg"}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Card Content */}
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <h4 className="font-semibold text-gray-800">{card.title}</h4>
                <div className="flex items-center space-x-1">
                  <span className="text-xs text-gray-500">#{card.order_index}</span>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      card.is_active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {card.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 line-clamp-3">{card.description}</p>
            </div>

            {/* Card Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                {/* Order Controls */}
                <button
                  onClick={() => updateOrder(card.id, Math.max(0, card.order_index - 1))}
                  disabled={index === 0}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                  title="Move up"
                >
                  <ArrowUpIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => updateOrder(card.id, card.order_index + 1)}
                  disabled={index === cards.length - 1}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                  title="Move down"
                >
                  <ArrowDownIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                {/* Toggle Active */}
                <button
                  onClick={() => toggleActive(card)}
                  className={`p-1 ${card.is_active ? "text-green-600" : "text-gray-400"} hover:text-green-700`}
                  title={card.is_active ? "Hide" : "Show"}
                >
                  {card.is_active ? <EyeIcon className="h-4 w-4" /> : <EyeSlashIcon className="h-4 w-4" />}
                </button>

                {/* Edit */}
                <button onClick={() => handleEdit(card)} className="p-1 text-blue-600 hover:text-blue-700" title="Edit">
                  <PencilIcon className="h-4 w-4" />
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(card)}
                  className="p-1 text-red-600 hover:text-red-700"
                  title="Delete"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cards.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <PresentationChartBarIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h4 className="text-lg font-semibold text-gray-600 mb-2">No ministry cards yet</h4>
          <p className="text-gray-500 mb-4">Create your first ministry card to showcase your church ministries</p>
          <button
            onClick={() => {
              setEditingCard(null)
              setFormData({ title: "", description: "", file: null, order_index: 0, is_active: true })
              setShowModal(true)
            }}
            className="btn-primary"
          >
            Add First Ministry Card
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {editingCard ? "Edit Ministry Card" : "Add New Ministry Card"}
                </h3>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ministry Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Optional - Upload an image for this ministry</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ministry Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    required
                    placeholder="e.g., Youth Ministry, Women's Fellowship"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    required
                    rows={4}
                    placeholder="Describe this ministry and its activities..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Display Order</label>
                  <input
                    type="number"
                    value={formData.order_index}
                    onChange={(e) => setFormData((prev) => ({ ...prev, order_index: Number.parseInt(e.target.value) }))}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Lower numbers appear first</p>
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
                    {uploading ? "Saving..." : editingCard ? "Update Card" : "Add Card"}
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
