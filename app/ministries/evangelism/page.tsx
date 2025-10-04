import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { MegaphoneIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

export default function EvangelismPage() {
  const programs = [
    {
      name: "Street Evangelism",
      time: "Saturday 2:00 PM - 5:00 PM",
      description: "Sharing the Gospel in communities and public places",
      location: "Various Locations",
    },
    {
      name: "House-to-House Visitation",
      time: "Sunday 3:00 PM - 6:00 PM",
      description: "Personal evangelism through home visits and prayer",
      location: "Community Areas",
    },
    {
      name: "Campus Ministry",
      time: "Friday 6:00 PM - 8:00 PM",
      description: "Reaching students in universities and colleges",
      location: "University Campuses",
    },
    {
      name: "Crusades & Revivals",
      time: "Monthly Events",
      description: "Large-scale evangelistic events and revival meetings",
      location: "Public Venues",
    },
  ]

  const activities = [
    {
      title: "Community Crusades",
      description: "Large evangelistic gatherings reaching thousands with the Gospel",
      image: "/images/church-images/church-service1.jpg",
    },
    {
      title: "Medical Outreach",
      description: "Combining healthcare services with Gospel presentation",
      image: "/images/church-images/church-service.jpg",
    },
    {
      title: "Prison Ministry",
      description: "Bringing hope and salvation to inmates through regular visits",
      image: "/images/church-images/church-building.jpg",
    },
  ]

  const leadership = [
    {
      name: "Elder Mary Boateng",
      position: "Evangelism Leader",
      description: "Leading evangelistic efforts with passion for souls",
    },
    {
      name: "Brother Samuel Adjei",
      position: "Outreach Coordinator",
      description: "Coordinating community outreach and evangelistic activities",
    },
    {
      name: "Sister Elizabeth Mensah",
      position: "Campus Ministry Leader",
      description: "Leading evangelistic efforts in educational institutions",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/church-images/church-service1.jpg')" }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <MegaphoneIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Evangelism Ministry</h1>
            <p className="text-xl">Sharing the Good News of Jesus Christ with our community and beyond</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To fulfill the Great Commission by reaching the lost with the Gospel of Jesus Christ through personal
              evangelism, community outreach, and strategic missions."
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
          <h2 className="section-title">Evangelistic Activities</h2>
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
          <h2 className="section-title">Evangelism Leadership</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the Harvest</h2>
          <p className="text-xl mb-8">
            Be part of God's mission to reach the lost. Every believer is called to share the Gospel and make disciples.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/contact"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Get Involved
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
