"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterLoading, setNewsletterLoading] = useState(false)
  const [quickContactData, setQuickContactData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [quickContactLoading, setQuickContactLoading] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setNewsletterLoading(true)

    try {
      const { error } = await supabase.from("newsletter_subscriptions").insert([
        {
          email: newsletterEmail,
          status: "active",
          subscribed_at: new Date().toISOString(),
        },
      ])

      if (error) throw error

      toast.success("Successfully subscribed to newsletter!")
      setNewsletterEmail("")
    } catch (error: any) {
      if (error.code === "23505") {
        toast.error("Email already subscribed!")
      } else {
        toast.error("Error subscribing. Please try again.")
      }
    } finally {
      setNewsletterLoading(false)
    }
  }

  const handleQuickContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setQuickContactLoading(true)

    try {
      const { error } = await supabase.from("requests").insert([
        {
          ...quickContactData,
          subject: "Quick Contact",
          status: "pending",
          source: "footer_form",
        },
      ])

      if (error) throw error

      toast.success("Message sent successfully!")
      setQuickContactData({ name: "", email: "", message: "" })
    } catch (error) {
      toast.error("Error sending message. Please try again.")
    } finally {
      setQuickContactLoading(false)
    }
  }

  const handleQuickContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setQuickContactData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Church Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img src="/images/cop-image.png" alt="Church Logo" className="h-12 w-12" />
              <div>
                <div className="text-lg font-bold">Church of Pentecost</div>
                <div className="text-sm text-gray-300">Living Faith Assembly</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              A vibrant community of believers committed to worship, fellowship, and spiritual growth in Accra, Ghana.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPinIcon className="h-4 w-4 text-red-400" />
                <span className="text-sm">HQJ3+5HF, Accra, Ghana</span>
              </div>
              <div className="flex items-center space-x-2">
                <PhoneIcon className="h-4 w-4 text-red-400" />
                <span className="text-sm">+233 (0) 24-123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <EnvelopeIcon className="h-4 w-4 text-red-400" />
                <span className="text-sm">coplivingfaithassembly@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <div className="space-y-3">
              <Link href="/about/beliefs" className="block text-gray-300 hover:text-white transition-colors">
                Our Beliefs
              </Link>
              <Link href="/about/mission" className="block text-gray-300 hover:text-white transition-colors">
                Mission & Vision
              </Link>
              <Link href="/ministries/youth" className="block text-gray-300 hover:text-white transition-colors">
                Youth Ministry
              </Link>
              <Link href="/ministries/women" className="block text-gray-300 hover:text-white transition-colors">
                Women Ministry
              </Link>
              <Link href="/contact" className="block text-gray-300 hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-gray-300 mb-4">Stay updated with our latest news and events.</p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-white placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={newsletterLoading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {newsletterLoading ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Contact</h3>
            <form onSubmit={handleQuickContactSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                value={quickContactData.name}
                onChange={handleQuickContactChange}
                placeholder="Your name"
                required
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-white placeholder-gray-400"
              />
              <input
                type="email"
                name="email"
                value={quickContactData.email}
                onChange={handleQuickContactChange}
                placeholder="Your email"
                required
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-white placeholder-gray-400"
              />
              <textarea
                name="message"
                value={quickContactData.message}
                onChange={handleQuickContactChange}
                placeholder="Your message"
                rows={3}
                required
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-white placeholder-gray-400 resize-none"
              />
              <button
                type="submit"
                disabled={quickContactLoading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {quickContactLoading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <h3 className="text-lg font-semibold mb-4 text-center">Find Us</h3>
          <div className="rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.6013419789603!2d-0.2363967!3d5.5819958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0x5a1b8b8b8b8b8b8b!2sHQJ3%2B5HF%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1705987654321!5m2!1sen!2sgh"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Church of Pentecost - Living Faith Assembly. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
