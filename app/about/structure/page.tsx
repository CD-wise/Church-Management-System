"use client"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"

export default function ChurchStructure() {
  const organizationalStructure = [
    {
      level: "Senior Leadership",
      positions: [
        { title: "Senior Pastor", description: "Overall spiritual leadership and vision" },
        { title: "Associate Pastor", description: "Assists in pastoral duties and church administration" },
        { title: "Assistant Pastor", description: "Supports pastoral team in ministry and outreach" },
      ],
    },
    {
      level: "Church Board",
      positions: [
        { title: "Board Chairman", description: "Leads the church board and governance" },
        { title: "Secretary", description: "Records meetings and handles correspondence" },
        { title: "Treasurer", description: "Manages church finances and budgets" },
        { title: "Board Members", description: "Provide oversight and strategic guidance" },
      ],
    },
    {
      level: "Ministry Leaders",
      positions: [
        { title: "Youth Ministry Leader", description: "Oversees youth programs and activities" },
        { title: "Women's Ministry Leader", description: "Leads women's fellowship and programs" },
        { title: "Men's Ministry Leader", description: "Coordinates men's fellowship and activities" },
        { title: "Children's Ministry Leader", description: "Manages children's programs and Sunday school" },
      ],
    },
  ]

  const departments = [
    {
      name: "Worship & Music",
      description: "Coordinates all worship services, choir, and musical activities",
      head: "Music Director",
      members: "Choir Members, Instrumentalists, Sound Technicians",
    },
    {
      name: "Evangelism & Missions",
      description: "Organizes outreach programs and missionary activities",
      head: "Evangelism Leader",
      members: "Evangelism Team, Mission Workers",
    },
    {
      name: "Education & Training",
      description: "Manages Sunday school, Bible studies, and training programs",
      head: "Education Director",
      members: "Sunday School Teachers, Bible Study Leaders",
    },
    {
      name: "Welfare & Benevolence",
      description: "Provides support and care for members in need",
      head: "Welfare Coordinator",
      members: "Welfare Committee, Volunteers",
    },
    {
      name: "Protocol & Ushering",
      description: "Manages church services and maintains order during worship",
      head: "Chief Usher",
      members: "Ushers, Protocol Team",
    },
    {
      name: "Media & Communications",
      description: "Handles church communications, website, and media presence",
      head: "Communications Director",
      members: "Media Team, Website Administrators",
    },
  ]

  const committees = [
    {
      name: "Finance Committee",
      purpose: "Oversees church finances, budgets, and financial planning",
      members: ["Treasurer", "Board Members", "Financial Advisors"],
    },
    {
      name: "Building Committee",
      purpose: "Manages church facilities, maintenance, and construction projects",
      members: ["Facilities Manager", "Board Representatives", "Technical Advisors"],
    },
    {
      name: "Discipleship Committee",
      purpose: "Develops and implements discipleship and spiritual growth programs",
      members: ["Pastors", "Ministry Leaders", "Mature Members"],
    },
    {
      name: "Events Committee",
      purpose: "Plans and coordinates church events, conferences, and special programs",
      members: ["Event Coordinators", "Ministry Representatives", "Volunteers"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Church Structure</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Understanding our organizational structure and leadership hierarchy
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Organizational Framework</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Living Faith Assembly operates under a well-structured organizational framework that ensures effective
            leadership, accountability, and spiritual growth. Our structure is designed to facilitate ministry
            excellence while maintaining biblical principles of church governance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Leadership</h3>
              <p className="text-gray-600">
                Strong pastoral leadership providing spiritual guidance and vision for the church
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl mb-4">⚖️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Governance</h3>
              <p className="text-gray-600">
                Transparent governance structure ensuring accountability and wise decision-making
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Ministry</h3>
              <p className="text-gray-600">
                Organized ministry departments serving various needs and age groups in our community
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Organizational Hierarchy</h2>

          <div className="space-y-12">
            {organizationalStructure.map((level, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-red-600 mb-6 text-center">{level.level}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {level.positions.map((position, posIndex) => (
                    <div key={posIndex} className="bg-white rounded-lg shadow-md p-6 text-center">
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">{position.title}</h4>
                      <p className="text-gray-600 text-sm">{position.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Ministry Departments</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{dept.name}</h3>
                <p className="text-gray-600 mb-4">{dept.description}</p>
                <div className="border-t pt-4">
                  <div className="mb-2">
                    <span className="font-medium text-red-600">Department Head: </span>
                    <span className="text-gray-700">{dept.head}</span>
                  </div>
                  <div>
                    <span className="font-medium text-red-600">Team Members: </span>
                    <span className="text-gray-700">{dept.members}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committees */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Church Committees</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {committees.map((committee, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{committee.name}</h3>
                <p className="text-gray-600 mb-4">{committee.purpose}</p>
                <div className="border-t pt-4">
                  <span className="font-medium text-red-600">Committee Members:</span>
                  <ul className="mt-2 space-y-1">
                    {committee.members.map((member, memberIndex) => (
                      <li key={memberIndex} className="text-gray-700 text-sm">
                        • {member}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance Principles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Governance Principles</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Biblical Foundation</h3>
              <p className="text-gray-600">
                Our structure is based on biblical principles of church leadership and governance, ensuring that Christ
                remains the head of our church.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Accountability</h3>
              <p className="text-gray-600">
                Multiple levels of accountability ensure transparency and responsible stewardship of resources and
                ministry responsibilities.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Collaborative Leadership</h3>
              <p className="text-gray-600">
                We believe in shared leadership where different gifts and talents are utilized for the benefit of the
                entire church body.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Servant Leadership</h3>
              <p className="text-gray-600">
                Our leaders are called to serve rather than be served, following the example of Jesus Christ in humble
                service to others.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/about/leadership" className="btn-primary mr-4">
              Meet Our Leaders
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Church Office
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
