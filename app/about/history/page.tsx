"use client"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"

export default function ChurchHistory() {
  const timeline = [
    {
      year: "1937",
      title: "The Beginning",
      description: "The Church of Pentecost was founded by Pastor James McKeown in Gold Coast (now Ghana)",
      image: "/images/about/about1.jpg",
    },
    {
      year: "1953",
      title: "First General Council",
      description: "The first General Council meeting was held, establishing the church's governance structure",
      image: "/images/about/about2.jpg",
    },
    {
      year: "1962",
      title: "Independence Era",
      description: "The church gained full autonomy and began rapid expansion across Ghana",
      image: "/images/about/about3.jpg",
    },
    {
      year: "1988",
      title: "Living Faith Assembly Founded",
      description: "Our local assembly was established in Accra to serve the growing community",
      image: "/images/about/about4.jpg",
    },
    {
      year: "2000",
      title: "New Millennium Growth",
      description: "Significant expansion of ministries and community outreach programs",
      image: "/images/about/about5.jpg",
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Embraced technology for online services and digital ministry during the pandemic",
      image: "/images/about/about6.jpg",
    },
  ]

  const foundingLeaders = [
    {
      name: "Pastor James McKeown",
      role: "Founder & First Chairman",
      period: "1937-1982",
      description:
        "Irish missionary who founded The Church of Pentecost and laid the foundation for Pentecostal Christianity in Ghana.",
      image: "/images/about/about7.jpg",
    },
    {
      name: "Prophet M.K. Yeboah",
      role: "Second Chairman",
      period: "1982-1998",
      description: "Led the church through significant growth and expansion across West Africa.",
      image: "/images/about/about1.jpg",
    },
    {
      name: "Apostle Dr. Michael Ntumy",
      role: "Third Chairman",
      period: "1998-2008",
      description: "Modernized church operations and strengthened international missions.",
      image: "/images/about/about2.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Church History</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              A journey of faith, growth, and service spanning over eight decades
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Heritage</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              The Church of Pentecost has a rich history that spans over 80 years, beginning with the vision of Pastor
              James McKeown in 1937. Our local assembly, Living Faith Assembly, continues this legacy of faith, service,
              and community impact in Accra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src="/images/church-images/main-headbuilding.jpg"
                alt="Living Faith Assembly Building"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Living Faith Assembly Today</h3>
              <p className="text-gray-600 mb-4">
                Our assembly stands as a testament to God's faithfulness and the dedication of countless believers who
                have contributed to our growth over the years.
              </p>
              <p className="text-gray-600">
                From humble beginnings to our current modern facility, we continue to be a beacon of hope and faith in
                our community, serving God and His people with excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Historical Timeline</h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-red-200 hidden md:block"></div>

            {timeline.map((event, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg hidden md:block z-10"></div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-600">
                    <div className="flex items-center mb-4">
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {event.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Leaders */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Founding Leaders</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {foundingLeaders.map((leader, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img src={leader.image || "/placeholder.svg"} alt={leader.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{leader.name}</h3>
                  <p className="text-red-600 font-medium mb-2">{leader.role}</p>
                  <p className="text-gray-500 text-sm mb-3">{leader.period}</p>
                  <p className="text-gray-600 text-sm">{leader.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Legacy Continues</h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            As we look back on our rich history, we are reminded of God's faithfulness and the dedication of those who
            have gone before us. Today, we continue to build upon this foundation, reaching new generations with the
            Gospel and serving our community with love and compassion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">80+</div>
              <p className="text-gray-600">Years of Ministry</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">500+</div>
              <p className="text-gray-600">Active Members</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">15+</div>
              <p className="text-gray-600">Ministry Departments</p>
            </div>
          </div>

          <div className="mt-12">
            <Link href="/about/mission" className="btn-primary mr-4">
              Our Mission & Vision
            </Link>
            <Link href="/about/leadership" className="btn-secondary">
              Current Leadership
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
