"use client"

import { useState, useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import BibleVerse from "@/components/BibleVerse"
import Link from "next/link"
import { ChevronLeftIcon, ChevronRightIcon, CalendarIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"
import { supabase } from "@/lib/supabase"

interface GalleryImage {
  id: string
  title: string
  image_url: string
  description?: string
  created_at: string
}

interface HeaderSlide {
  id: string
  title: string
  subtitle: string
  image_url: string
  order_index: number
  is_active: boolean
}

interface MinistryCard {
  id: string
  title: string
  description: string
  image_url: string | null
  order_index: number
  is_active: boolean
}

interface WebsiteSetting {
  setting_key: string
  setting_value: string
}

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  event_time: string
  location: string
  image_url?: string
}

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [headerSlides, setHeaderSlides] = useState<HeaderSlide[]>([])
  const [ministryCards, setMinistryCards] = useState<MinistryCard[]>([])
  const [websiteSettings, setWebsiteSettings] = useState<Record<string, string>>({})
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  const fallbackSlides = [
    {
      id: "fallback-1",
      image_url: "/images/church-images/main-headbuilding.jpg",
      title: "Welcome to Living Faith Assembly",
      subtitle: "The Church of Pentecost - Where Faith Comes Alive",
      order_index: 0,
      is_active: true,
    },
    {
      id: "fallback-2",
      image_url: "/images/church-images/church-service.jpg",
      title: "Growing in Faith Together",
      subtitle: "Building strong relationships with God and each other",
      order_index: 1,
      is_active: true,
    },
    {
      id: "fallback-3",
      image_url: "/images/church-images/church-service1.jpg",
      title: "Serving Our Community",
      subtitle: "Making a positive impact in Accra and beyond",
      order_index: 2,
      is_active: true,
    },
  ]

  const fallbackMinistries = [
    {
      id: "fallback-1",
      title: "Youth Ministry",
      description: "Empowering young people to live for Christ",
      image_url: "/ministries/youth/youth.jpg",
      order_index: 0,
      is_active: true,
    },
    {
      id: "fallback-2",
      title: "Women Ministry",
      description: "Building godly women of virtue and strength",
      image_url: "/ministries/women/women.jpg",
      order_index: 1,
      is_active: true,
    },
    {
      id: "fallback-3",
      title: "Men Ministry",
      description: "Raising godly men to lead their families and communities",
      image_url: "/ministries/pemem/men.jpg",
      order_index: 2,
      is_active: true,
    },
    {
      id: "fallback-4",
      title: "Children Ministry",
      description: "Nurturing the next generation in God's love",
      image_url: "/ministries/children/children-theme.jpeg",
      order_index: 3,
      is_active: true,
    },
  ]

  const fallbackEvents = [
    {
      id: "fallback-1",
      title: "Annual Convention 2024",
      description: "Join us for three days of powerful worship, teaching, and fellowship",
      event_date: "2024-03-15",
      event_time: "All Day",
      location: "Church Premises",
    },
    {
      id: "fallback-2",
      title: "Youth Camp",
      description: "A transformative weekend for young people to encounter God",
      event_date: "2024-04-05",
      event_time: "Weekend",
      location: "Camp Grounds",
    },
    {
      id: "fallback-3",
      title: "Women's Conference",
      description: "Empowering women to fulfill their divine purpose",
      event_date: "2024-05-10",
      event_time: "9:00 AM - 4:00 PM",
      location: "Church Hall",
    },
  ]

  const services = [
    {
      title: "Sunday Worship Service",
      time: "8:00 AM - 12:00 PM",
      description: "Join us for inspiring worship, powerful preaching, and fellowship",
      icon: "🙏",
    },
    {
      title: "Wednesday Bible Study",
      time: "6:00 PM - 8:00 PM",
      description: "Deepen your understanding of God's word through interactive study",
      icon: "📖",
    },
    {
      title: "Friday Prayer Meeting",
      time: "6:00 PM - 7:30 PM",
      description: "Come together for powerful prayer and spiritual breakthrough",
      icon: "🕊️",
    },
  ]

  const activeSlides = headerSlides.length > 0 ? headerSlides : fallbackSlides
  const activeMinistries = ministryCards.length > 0 ? ministryCards : fallbackMinistries
  const displayEvents = upcomingEvents.length > 0 ? upcomingEvents : fallbackEvents

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [activeSlides.length])

  useEffect(() => {
    fetchAllContent()
  }, [])

  const fetchAllContent = async () => {
    try {
      const { data: slides, error: slidesError } = await supabase
        .from("header_slides")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true })

      if (slidesError) throw slidesError
      setHeaderSlides(slides || [])

      const { data: cards, error: cardsError } = await supabase
        .from("ministry_cards")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true })

      if (cardsError) throw cardsError
      setMinistryCards(cards || [])

      const { data: settings, error: settingsError } = await supabase
        .from("website_settings")
        .select("setting_key, setting_value")

      if (settingsError) throw settingsError

      const settingsMap: Record<string, string> = {}
      settings?.forEach((setting) => {
        settingsMap[setting.setting_key] = setting.setting_value || ""
      })
      setWebsiteSettings(settingsMap)

      const { data: images, error: imagesError } = await supabase
        .from("gallery_images")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(6)

      if (imagesError) throw imagesError
      setGalleryImages(images || [])

      const { data: events, error: eventsError } = await supabase
        .from("events")
        .select("id, title, description, event_date, event_time, location, image_url")
        .eq("is_active", true)
        .gte("event_date", new Date().toISOString().split("T")[0])
        .order("event_date", { ascending: true })
        .limit(3)

      if (eventsError) throw eventsError
      setUpcomingEvents(events || [])
    } catch (error) {
      console.error("Error fetching content:", error)
    } finally {
      setLoading(false)
    }
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)
  }

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        {activeSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image_url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" />
            <div className="relative h-full flex items-center justify-center text-center text-white px-4">
              <div className="max-w-4xl mx-auto">
                <img
                  src="/images/cop-image.png"
                  alt="Church Logo"
                  className="h-14 w-14 sm:h-16 sm:w-16 mx-auto mb-6 sm:mb-8"
                />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-6 sm:mb-8 leading-tight font-serif">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 px-2 font-light leading-relaxed">
                  {slide.subtitle}
                </p>
                <Link
                  href="/contact"
                  className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-8 sm:py-4 sm:px-10 rounded-lg transition-all text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl"
                >
                  Join Us Today
                </Link>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-4 sm:left-6 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all border border-white/20"
        >
          <ChevronLeftIcon className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 sm:right-6 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all border border-white/20"
        >
          <ChevronRightIcon className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {activeSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50 w-1.5"
              }`}
            />
          ))}
        </div>
      </section>

      <BibleVerse />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-6 font-serif">
              {websiteSettings.site_title || "Welcome to Our Church Family"}
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {websiteSettings.site_description ||
                "We are a vibrant community of believers committed to worshipping God, growing in faith, and serving our community with love and compassion."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            <div className="bg-card border border-border rounded-lg p-8 sm:p-10 text-center hover:border-primary/30 transition-all">
              <h3 className="text-xl sm:text-2xl font-normal mb-4 text-foreground">Worship</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Experience authentic worship that connects you with God and transforms your heart.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 sm:p-10 text-center hover:border-primary/30 transition-all">
              <h3 className="text-xl sm:text-2xl font-normal mb-4 text-foreground">Fellowship</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Build meaningful relationships with fellow believers in a loving and supportive community.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 sm:p-10 text-center hover:border-primary/30 transition-all sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl sm:text-2xl font-normal mb-4 text-foreground">Service</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Make a difference in our community through various outreach programs and ministry opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground text-center mb-16 sm:mb-20 font-serif">
            Service Times
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-8 sm:p-10 text-center hover:border-primary/30 transition-all"
              >
                <h3 className="text-xl sm:text-2xl font-normal mb-3 text-foreground">{service.title}</h3>
                <p className="text-primary font-medium mb-4 text-sm sm:text-base">{service.time}</p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground text-center mb-16 sm:mb-20 font-serif">
            Our Ministries
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {activeMinistries.map((ministry) => (
              <div
                key={ministry.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all"
              >
                <div
                  className="h-48 sm:h-56 bg-cover bg-center"
                  style={{ backgroundImage: `url(${ministry.image_url || "/placeholder.svg?height=200&width=300"})` }}
                />
                <div className="p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-normal mb-3 text-foreground">{ministry.title}</h3>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{ministry.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {galleryImages.length > 0 && (
        <section className="py-16 sm:py-20 lg:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground text-center mb-16 sm:mb-20 font-serif">
              Gallery
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {galleryImages.map((image) => (
                <div
                  key={image.id}
                  className="relative group overflow-hidden rounded-lg border border-border hover:border-primary/30 transition-all"
                >
                  <img
                    src={image.image_url || "/placeholder.svg"}
                    alt={image.title}
                    className="w-full h-40 sm:h-56 lg:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                    <div className="text-white text-center">
                      <h3 className="text-sm sm:text-base font-medium mb-1">{image.title}</h3>
                      {image.description && <p className="text-xs hidden sm:block">{image.description}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12 sm:mt-16">
              <Link
                href="/gallery"
                className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-8 rounded-lg transition-all shadow-sm hover:shadow-md"
              >
                View Full Gallery
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground text-center mb-16 sm:mb-20 font-serif">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayEvents.map((event) => (
              <div
                key={event.id}
                className="bg-card border border-border rounded-lg p-8 sm:p-10 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center mb-5 text-primary">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  <span className="font-medium text-sm sm:text-base">{formatEventDate(event.event_date)}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-normal mb-4 text-foreground">{event.title}</h3>
                <div className="flex items-center mb-3 text-muted-foreground">
                  <ClockIcon className="h-4 w-4 mr-2" />
                  <span className="text-xs sm:text-sm">{event.event_time}</span>
                </div>
                <div className="flex items-center mb-4 text-muted-foreground">
                  <MapPinIcon className="h-4 w-4 mr-2" />
                  <span className="text-xs sm:text-sm">{event.location}</span>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-6 font-serif">
            Ready to Join Our Church Family?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl mb-10 leading-relaxed opacity-90">
            We would love to welcome you into our community. Come as you are and experience God's love with us.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-medium py-3 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl"
            >
              Visit Us
            </Link>
            <Link
              href="/about/beliefs"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-medium py-3 px-8 rounded-lg transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
