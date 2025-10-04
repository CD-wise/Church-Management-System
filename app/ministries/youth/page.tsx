import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { UserGroupIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

export default function YouthMinistryPage() {
  const programs = [
    {
      name: "Youth Sunday Service",
      time: "Saturday 4:00 PM - 6:00 PM",
      description: "Dynamic worship, relevant teaching, and fellowship for young people",
      location: "Youth Hall",
    },
    {
      name: "Youth Bible Study",
      time: "Wednesday 7:00 PM - 8:30 PM",
      description: "Interactive Bible study sessions focusing on practical Christian living",
      location: "Youth Hall",
    },
    {
      name: "Youth Prayer Meeting",
      time: "Friday 6:00 PM - 7:00 PM",
      description: "Powerful prayer sessions for spiritual breakthrough and growth",
      location: "Prayer Room",
    },
    {
      name: "Youth Outreach",
      time: "Monthly - Last Saturday",
      description: "Community service and evangelism activities",
      location: "Various Locations",
    },
  ]

  const activities = [
    {
      title: "Youth Camp",
      description: "Annual youth camp for spiritual growth and fellowship",
      image: "/ministries/youth/youth1.jpg",
    },
    {
      title: "Talent Show",
      description: "Showcasing God-given talents and abilities",
      image: "/ministries/youth/youth2.jpg",
    },
    {
      title: "Community Service",
      description: "Serving our community with love and compassion",
      image: "/ministries/youth/youth4.jpg",
    },
  ]

  const leadership = [
    {
      name: "Pastor John Mensah",
      position: "Youth Pastor",
      description: "Leading our youth with passion and dedication for over 8 years",
    },
    {
      name: "Sister Grace Asante",
      position: "Assistant Youth Leader",
      description: "Supporting youth development and mentorship programs",
    },
    {
      name: "Brother Samuel Osei",
      position: "Youth Coordinator",
      description: "Organizing events and coordinating youth activities",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/ministries/youth/youth.jpg')" }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <UserGroupIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Youth Ministry</h1>
            <p className="text-xl">
              Empowering young people to live for Christ and make a difference in their generation
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To raise a generation of young people who are passionate about God, grounded in His Word, and committed
              to transforming their communities through the power of the Gospel."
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
          <h2 className="section-title">Youth Activities</h2>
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
          <h2 className="section-title">Youth Leadership</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Youth Community</h2>
          <p className="text-xl mb-8">
            Be part of a vibrant community of young believers who are passionate about God and making a difference.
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
