import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { ShieldCheckIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

export default function MenMinistryPage() {
  const programs = [
    {
      name: "PEMEM Fellowship",
      time: "Saturday 5:00 PM - 7:00 PM",
      description: "Pentecost Men's Ministry fellowship for spiritual growth and brotherhood",
      location: "Men's Hall",
    },
    {
      name: "Men's Bible Study",
      time: "Wednesday 7:00 PM - 8:30 PM",
      description: "Bible study focusing on godly manhood and leadership principles",
      location: "Conference Room",
    },
    {
      name: "Prayer Warriors",
      time: "Friday 5:00 AM - 6:00 AM",
      description: "Early morning prayer sessions for spiritual warfare and intercession",
      location: "Prayer Room",
    },
    {
      name: "Fatherhood Training",
      time: "Monthly - Third Saturday",
      description: "Training sessions on biblical fatherhood and family leadership",
      location: "Main Hall",
    },
  ]

  const activities = [
    {
      title: "Men's Conference",
      description: "Annual conference for spiritual empowerment and leadership development",
      image: "/ministries/pemem/men.jpg",
    },
    {
      title: "Community Service",
      description: "Serving the community through various outreach programs",
      image: "/ministries/pemem/men.jpg",
    },
    {
      title: "Mentorship Program",
      description: "Mentoring young men in faith, character, and life skills",
      image: "/ministries/pemem/men.jpg",
    },
  ]

  const leadership = [
    {
      name: "Elder Samuel Boateng",
      position: "PEMEM Leader",
      description: "Leading men's ministry with focus on spiritual maturity and leadership",
    },
    {
      name: "Deacon Francis Osei",
      position: "Assistant Leader",
      description: "Supporting men's programs and coordinating activities",
    },
    {
      name: "Brother Michael Asante",
      position: "Youth Coordinator",
      description: "Mentoring young men and coordinating youth-related activities",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/ministries/pemem/men.jpg')" }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ShieldCheckIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Men's Ministry (PEMEM)</h1>
            <p className="text-xl">Raising godly men who are strong in faith, character, and leadership</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To develop godly men who are spiritually mature, emotionally stable, and committed to leading their
              families, church, and communities according to biblical principles."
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
          <h2 className="section-title">Men's Activities</h2>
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
          <h2 className="section-title">Men's Leadership</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Brotherhood</h2>
          <p className="text-xl mb-8">
            Be part of a community of men committed to growing in faith, character, and leadership for God's glory.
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
