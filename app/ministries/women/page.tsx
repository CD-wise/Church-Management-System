import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { HeartIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

export default function WomenMinistryPage() {
  const programs = [
    {
      name: "Women's Fellowship",
      time: "Saturday 3:00 PM - 5:00 PM",
      description: "Weekly fellowship for spiritual growth, prayer, and sisterhood",
      location: "Main Sanctuary",
    },
    {
      name: "Bible Study for Women",
      time: "Thursday 6:00 PM - 7:30 PM",
      description: "In-depth Bible study focusing on women's spiritual development",
      location: "Women's Hall",
    },
    {
      name: "Prayer Warriors",
      time: "Tuesday 5:00 AM - 6:00 AM",
      description: "Early morning prayer sessions for intercession and spiritual warfare",
      location: "Prayer Room",
    },
    {
      name: "Marriage Enrichment",
      time: "Monthly - Second Saturday",
      description: "Programs for married women focusing on godly marriage principles",
      location: "Conference Room",
    },
  ]

  const activities = [
    {
      title: "Women's Conference",
      description: "Annual conference for spiritual empowerment and fellowship",
      image: "/ministries/women/women1.jpg",
    },
    {
      title: "Community Outreach",
      description: "Serving the community through various charitable activities",
      image: "/ministries/women/women2.jpg",
    },
    {
      title: "Skills Training",
      description: "Empowering women with practical skills and entrepreneurship",
      image: "/ministries/women/women.jpg",
    },
  ]

  const leadership = [
    {
      name: "Pastor Grace Mensah",
      position: "Women's Ministry Leader",
      description: "Leading women's ministry with passion for discipleship and empowerment",
    },
    {
      name: "Sister Mary Asante",
      position: "Assistant Leader",
      description: "Supporting women's programs and coordinating activities",
    },
    {
      name: "Sister Joyce Osei",
      position: "Prayer Coordinator",
      description: "Leading prayer initiatives and spiritual warfare activities",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/ministries/women/women.jpg')" }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <HeartIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Women's Ministry</h1>
            <p className="text-xl">Empowering women to be virtuous, strong, and influential in God's kingdom</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To raise godly women who are rooted in God's Word, equipped for service, and committed to impacting their
              families, church, and communities for Christ."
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
          <h2 className="section-title">Women's Activities</h2>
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
          <h2 className="section-title">Women's Leadership</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Women's Community</h2>
          <p className="text-xl mb-8">
            Be part of a sisterhood that encourages, supports, and empowers women to fulfill their God-given purpose.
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
