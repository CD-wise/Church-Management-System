import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { EyeIcon, FlagIcon, HeartIcon } from "@heroicons/react/24/outline"

export default function MissionPage() {
  const values = [
    {
      title: "Worship",
      description: "We are committed to authentic worship that honors God and transforms hearts.",
      icon: "🙏",
    },
    {
      title: "Fellowship",
      description: "We foster genuine relationships and community among believers.",
      icon: "👥",
    },
    {
      title: "Discipleship",
      description: "We are dedicated to growing mature disciples of Jesus Christ.",
      icon: "📚",
    },
    {
      title: "Service",
      description: "We serve our community with love, compassion, and excellence.",
      icon: "❤️",
    },
    {
      title: "Evangelism",
      description: "We are passionate about sharing the Gospel with the lost.",
      icon: "📢",
    },
    {
      title: "Prayer",
      description: "We believe in the power of prayer and seek God in all things.",
      icon: "🕊️",
    },
  ]

  const objectives = [
    "To evangelize the world through the power of the Holy Spirit",
    "To establish and nurture local churches",
    "To train and equip leaders for ministry",
    "To provide social services to communities",
    "To promote unity among believers",
    "To demonstrate God's love through practical service",
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FlagIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Mission & Vision</h1>
          <p className="text-xl">
            Guided by God's purpose, we are committed to transforming lives and communities through the Gospel of Jesus
            Christ.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <FlagIcon className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          </div>

          <div className="card text-center">
            <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed">
              "To evangelize, plant churches, nurture members into maturity, and provide social services in
              demonstration of the love of Christ."
            </blockquote>
            <p className="text-gray-500 mt-4">- Living Faith Assembly Mission Statement</p>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <EyeIcon className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Vision</h2>
          </div>

          <div className="card text-center">
            <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed">
              "To be a vibrant, Spirit-filled church that transforms lives, strengthens families, and impacts
              communities for the Kingdom of God."
            </blockquote>
            <p className="text-gray-500 mt-4">- Living Faith Assembly Vision Statement</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <HeartIcon className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Our Objectives</h2>
          <div className="card">
            <div className="space-y-4">
              {objectives.map((objective, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{objective}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Us in Our Mission</h2>
          <p className="text-xl mb-8">
            Be part of a community that is making a difference in Accra and beyond. Together, we can transform lives and
            impact our world for Christ.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/contact"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Get Involved
            </a>
            <a
              href="/ministries"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-3 px-8 rounded-lg transition-all"
            >
              Explore Ministries
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
