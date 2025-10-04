import DynamicAboutPage from "@/components/about/DynamicAboutPage"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { BookOpenIcon } from "@heroicons/react/24/outline"

// Fallback content (original hardcoded content)
function FallbackBeliefsPage() {
  const coreBeliefs = [
    {
      title: "The Holy Trinity",
      description: "We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit.",
      icon: "✝️",
      scripture: "Matthew 28:19",
    },
    {
      title: "Salvation by Grace",
      description: "We believe that salvation is by grace through faith in Jesus Christ alone.",
      icon: "🙏",
      scripture: "Ephesians 2:8-9",
    },
    {
      title: "The Authority of Scripture",
      description: "We believe the Bible is the inspired, infallible Word of God and our final authority.",
      icon: "📖",
      scripture: "2 Timothy 3:16-17",
    },
    {
      title: "The Second Coming",
      description: "We believe in the personal, visible return of Jesus Christ to earth.",
      icon: "👑",
      scripture: "Acts 1:11",
    },
    {
      title: "Baptism in the Holy Spirit",
      description: "We believe in the baptism in the Holy Spirit with the evidence of speaking in tongues.",
      icon: "🔥",
      scripture: "Acts 2:4",
    },
    {
      title: "Divine Healing",
      description: "We believe in divine healing through the atonement of Jesus Christ.",
      icon: "💊",
      scripture: "Isaiah 53:5",
    },
  ]

  const doctrinalStatements = [
    {
      title: "The Nature of God",
      content:
        "We believe in one true God, eternally existing in three persons: Father, Son, and Holy Spirit. Each person of the Trinity is fully God, yet there is only one God. God is spirit, and those who worship Him must worship in spirit and truth.",
    },
    {
      title: "Jesus Christ",
      content:
        "We believe that Jesus Christ is the Son of God, conceived by the Holy Spirit, born of the Virgin Mary. He is both fully God and fully man. He lived a sinless life, died on the cross for our sins, rose from the dead, and ascended to heaven.",
    },
    {
      title: "The Holy Spirit",
      content:
        "We believe in the Holy Spirit as the third person of the Trinity. He convicts the world of sin, regenerates those who believe, and indwells, guides, instructs, and empowers believers for godly living and service.",
    },
    {
      title: "The Church",
      content:
        "We believe the Church is the body of Christ, composed of all believers. The local church is a community of believers organized to worship God, edify one another, and evangelize the world.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpenIcon className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Beliefs</h1>
          <p className="text-xl">
            Founded on the solid rock of God's Word, our beliefs guide our worship, fellowship, and service to God and
            community.
          </p>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Core Beliefs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreBeliefs.map((belief, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{belief.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{belief.title}</h3>
                <p className="text-gray-600 mb-4">{belief.description}</p>
                <p className="text-red-600 font-medium text-sm">{belief.scripture}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctrinal Statements */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Doctrinal Statements</h2>
          <div className="space-y-8">
            {doctrinalStatements.map((statement, index) => (
              <div key={index} className="card">
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">{statement.title}</h3>
                <p className="text-gray-600 leading-relaxed">{statement.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statement of Faith */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Our Statement of Faith</h2>
          <div className="card">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                As members of The Church of Pentecost, we hold fast to the fundamental truths of Christianity as
                revealed in the Holy Scriptures. Our faith is built upon the foundation of the apostles and prophets,
                with Jesus Christ as the chief cornerstone.
              </p>

              <h3 className="text-xl font-semibold mb-3 text-gray-800">We Believe:</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• In the verbal inspiration and authority of the Scriptures</li>
                <li>• In one God eternally existing in three persons</li>
                <li>
                  • In the virgin birth, sinless life, atoning death, bodily resurrection, and ascension of Jesus Christ
                </li>
                <li>• In the necessity of regeneration by the Holy Spirit for salvation</li>
                <li>
                  • In the present ministry of the Holy Spirit by whose indwelling the Christian is enabled to live a
                  godly life
                </li>
                <li>• In the resurrection of both the saved and the lost</li>
                <li>• In the spiritual unity of believers in our Lord Jesus Christ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function BeliefsPage() {
  return <DynamicAboutPage pageSlug="beliefs" fallbackContent={<FallbackBeliefsPage />} />
}
