import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { MusicalNoteIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

export default function MusicMinistryPage() {
  const programs = [
    {
      name: "Choir Practice",
      time: "Thursday 6:00 PM - 8:00 PM",
      description: "Weekly rehearsals for Sunday worship and special events",
      location: "Main Sanctuary",
    },
    {
      name: "Instrumentalist Training",
      time: "Saturday 10:00 AM - 12:00 PM",
      description: "Training sessions for keyboard, guitar, drums, and other instruments",
      location: "Music Room",
    },
    {
      name: "Youth Choir",
      time: "Saturday 2:00 PM - 4:00 PM",
      description: "Special choir for young people and teenagers",
      location: "Youth Hall",
    },
    {
      name: "Worship Team Meeting",
      time: "Sunday 7:00 AM - 8:00 AM",
      description: "Pre-service preparation and prayer for worship team",
      location: "Music Room",
    },
  ]

  const activities = [
    {
      title: "Music Concert",
      description: "Annual music concert featuring various choirs and instrumentalists",
      image: "/images/church-images/church-service.jpg",
    },
    {
      title: "Worship Nights",
      description: "Special worship services focused on praise and worship",
      image: "/images/church-images/church-service1.jpg",
    },
    {
      title: "Music Training Workshop",
      description: "Intensive training sessions for aspiring musicians and singers",
      image: "/images/church-images/church-building.jpg",
    },
  ]

  const leadership = [
    {
      name: "Minister Samuel Adjei",
      position: "Music Ministry Leader",
      description: "Leading worship and coordinating all music-related activities",
    },
    {
      name: "Sister Grace Osei",
      position: "Choir Director",
      description: "Directing the main choir and training new members",
    },
    {
      name: "Brother Michael Asante",
      position: "Instrumentalist Coordinator",
      description: "Training and coordinating instrumentalists for worship services",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/church-images/church-service.jpg')" }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <MusicalNoteIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Music Ministry</h1>
            <p className="text-xl">Leading God's people in worship through music and song</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To lead God's people into His presence through anointed worship, using our musical gifts to glorify God
              and edify the body of Christ."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Our Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{program.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    <span className="text-sm">{program.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPinIcon className="h-4 w-4 mr-2" />
                    <span className="text-sm">{program.location}</span>
                  </div>
                </div>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Music Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <div key={index} className="ministry-card">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${activity.image})` }} />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{activity.title}</h3>
                  <p className="text-gray-600">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Music Ministry Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="card text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{leader.name}</h3>
                <p className="text-red-600 font-medium mb-3">{leader.position}</p>
                <p className="text-gray-600">{leader.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Use Your Musical Gift</h2>
          <p className="text-xl mb-8">
            God has given you musical talents to bless His people. Join our music ministry and be part of leading
            worship.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/contact"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Join Music Ministry
            </Link>
            <Link
              href="/gallery"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-3 px-8 rounded-lg transition-all"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
