import DynamicMinistryPage from "@/components/ministries/DynamicMinistryPage"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { SparklesIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline"

// Fallback content (original hardcoded content)
function FallbackChildrenMinistryPage() {
  const programs = [
    {
      name: "Sunday School",
      time: "Sunday 8:00 AM - 9:00 AM",
      description: "Age-appropriate Bible lessons and activities for children",
      location: "Children's Hall",
    },
    {
      name: "Children's Church",
      time: "Sunday 10:00 AM - 12:00 PM",
      description: "Worship service designed specifically for children",
      location: "Children's Sanctuary",
    },
    {
      name: "Midweek Bible Club",
      time: "Wednesday 4:00 PM - 5:30 PM",
      description: "Fun Bible study sessions with games and activities",
      location: "Children's Hall",
    },
    {
      name: "Holiday Bible School",
      time: "School Holidays",
      description: "Intensive Bible study and fun activities during school breaks",
      location: "Church Premises",
    },
  ]

  const activities = [
    {
      title: "Children's Day",
      description: "Special celebration honoring children with performances and gifts",
      image: "/ministries/children/children-theme.jpeg",
    },
    {
      title: "Bible Quiz Competition",
      description: "Encouraging children to learn and memorize Bible verses",
      image: "/ministries/children/Children-praying-in-Tanzania-secondary.jpg",
    },
    {
      title: "Community Outreach",
      description: "Teaching children to serve others through community projects",
      image: "/ministries/children/Boys-praying-in-Uganda-secondary.jpg",
    },
  ]

  const leadership = [
    {
      name: "Sister Joyce Mensah",
      position: "Children's Ministry Leader",
      description: "Leading children's ministry with passion for nurturing young hearts",
    },
    {
      name: "Sister Rebecca Asante",
      position: "Sunday School Coordinator",
      description: "Coordinating Sunday school programs and curriculum",
    },
    {
      name: "Brother David Osei",
      position: "Youth Coordinator",
      description: "Working with older children and pre-teens",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/ministries/children/children-theme.jpeg')" }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SparklesIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Children's Ministry</h1>
            <p className="text-xl">Nurturing the next generation in God's love and truth</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="card">
            <blockquote className="text-xl text-gray-700 italic leading-relaxed">
              "To provide a safe, loving, and nurturing environment where children can learn about God's love, grow in
              their faith, and develop into godly young people who will serve Him all their lives."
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
          <h2 className="section-title">Children's Activities</h2>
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
          <h2 className="section-title">Children's Ministry Leadership</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Bring Your Children</h2>
          <p className="text-xl mb-8">
            Give your children the gift of a strong spiritual foundation in a loving and nurturing environment.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/contact"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Register Your Child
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

export default function ChildrenMinistryPage() {
  return <DynamicMinistryPage ministrySlug="children" fallbackContent={<FallbackChildrenMinistryPage />} />
}
