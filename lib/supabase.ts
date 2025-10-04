import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Storage bucket name
export const CHURCH_GALLERY_BUCKET = "church-gallery"

// Database types
export interface Member {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  date_of_birth: string
  gender: string
  marital_status: string
  occupation: string
  address: string
  emergency_contact: string
  emergency_phone: string
  membership_date: string
  status: string
  created_at: string
  updated_at: string
}

export interface Request {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: string
  source: string
  created_at: string
  updated_at: string
}

export interface Admin {
  id: string
  user_id: string
  email: string
  created_at: string
}

export interface NewsletterSubscription {
  id: string
  email: string
  name?: string
  subscribed_at: string
  status: string
}

export interface GalleryImage {
  id: string
  title: string
  description: string
  image_url: string
  storage_path: string
  category: string
  created_at: string
  updated_at: string
}

// Helper function to get public URL from storage
export const getStorageUrl = (path: string) => {
  try {
    const { data } = supabase.storage.from(CHURCH_GALLERY_BUCKET).getPublicUrl(path)
    return data.publicUrl
  } catch (error) {
    console.error("Error getting storage URL:", error)
    return "/placeholder.svg?height=400&width=400"
  }
}

// Helper function to upload image
export const uploadImage = async (file: File, path: string) => {
  try {
    const { data, error } = await supabase.storage.from(CHURCH_GALLERY_BUCKET).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    })

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error uploading image:", error)
    throw error
  }
}

// Helper function to delete image
export const deleteImage = async (path: string) => {
  try {
    const { error } = await supabase.storage.from(CHURCH_GALLERY_BUCKET).remove([path])
    if (error) throw error
  } catch (error) {
    console.error("Error deleting image:", error)
    throw error
  }
}

// Simplified admin check that avoids recursion
export const checkIsAdmin = async (userId: string): Promise<boolean> => {
  try {
    // Use a direct query without RLS to avoid recursion
    const { data, error } = await supabase.from("admins").select("id").eq("user_id", userId).maybeSingle()

    if (error) {
      console.error("Error checking admin status:", error)
      return false
    }

    return !!data
  } catch (error) {
    console.error("Error in checkIsAdmin:", error)
    return false
  }
}
