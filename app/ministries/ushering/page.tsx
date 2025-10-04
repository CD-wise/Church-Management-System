import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { HandRaisedIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

export default function UsheringMinistryPage() {
  const programs = [
    {
      name: "Ushering Training",
      time: "Saturday 4:00 PM - 6:00 PM",
      description: "Training sessions for new and existing ushers on protocols and service",
      location: "Main Sanctuary",
    },
    {
      name: "Sunday Service Duty",
      time: "Sunday 8:00 AM - 1:00 PM",
      description: "Serving during Sunday worship services with excellence",
      location: "Church Premises",
    },
    {
      name: "Special Events Support",
      time: "As Scheduled",
      description: "Providing ushering services for special church events and programs",
      location: "Various Venues",
    },
    {
      name: "Monthly Meeting",
      time: "First Saturday 3:00 PM",
      description: "Monthly meetings for planning, training, and fellowship",
      location: "Conference Room",
    },
  ]

  const activities = [
    {
      title: "Service Excellence",
      description: "Maintaining high standards of service during worship and events",
      image: "/images/church-images/church-service.jpg",
    },
    {
      title: "Guest Reception",
      description: "Welcoming and assisting visitors and new members",
      image: "/images/church-images/church-service1.jpg",
    },
    {
      title: "Event Coordination",
      description: "Supporting major church events with professional ushering",
      image: "/images/church-images/church-building.jpg",
    },
  ]

  const leadership = [
    {
      name: "Deacon Peter Asante",
      position: "Chief Usher",
      description: "Leading the ushering ministry with dedication to excellence in service",
    },
    {
      name: "Sister Grace Boateng",
      position: "Assistant Chief Usher",
      description: "Supporting ushering operations and training new members",
    },
    {
      name: "Brother David Mensah",
      position: "Training Coordinator",
      description: "Coordinating training programs and maintaining service standards",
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
            <HandRaisedIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Ushering Ministry</h1>
            <p className="text-xl">Serving with excellence and creating a welcoming atmosphere for all</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To serve God's people with excellence, creating a welcoming and orderly environment that enhances worship
              and fellowship in God's house."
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
          <h2 className="section-title">Ushering Activities</h2>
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
          <h2 className="section-title">Ushering Leadership</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Serve with Excellence</h2>
          <p className="text-xl mb-8">
            Join our ushering ministry and be part of creating a welcoming environment where people can encounter God.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/contact"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Join Ushering Ministry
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
