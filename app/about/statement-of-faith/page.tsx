"use client"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"

export default function StatementOfFaith() {
  const doctrinalBeliefs = [
    {
      title: "The Holy Scriptures",
      content:
        "We believe that the Bible is the inspired, infallible, and authoritative Word of God. It is the complete revelation of God's will for salvation and the ultimate authority for Christian faith and practice.",
      scripture: "2 Timothy 3:16-17, 2 Peter 1:20-21",
    },
    {
      title: "The Godhead",
      content:
        "We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit. Each person of the Trinity is fully God, yet there is only one God.",
      scripture: "Matthew 28:19, 2 Corinthians 13:14, 1 John 5:7",
    },
    {
      title: "Jesus Christ",
      content:
        "We believe that Jesus Christ is the eternal Son of God, who became man without ceasing to be God. He was born of a virgin, lived a sinless life, died on the cross for our sins, rose from the dead, and ascended to heaven.",
      scripture: "John 1:1,14, Isaiah 7:14, 1 Corinthians 15:3-4",
    },
    {
      title: "The Holy Spirit",
      content:
        "We believe in the Holy Spirit as the third person of the Trinity, who convicts of sin, regenerates, sanctifies, and empowers believers for Christian living and service.",
      scripture: "John 16:8, Titus 3:5, 1 Corinthians 12:7-11",
    },
    {
      title: "Salvation",
      content:
        "We believe that salvation is by grace alone through faith alone in Christ alone. It is not by works, but is a free gift from God to all who believe in Jesus Christ as their personal Lord and Savior.",
      scripture: "Ephesians 2:8-9, Romans 10:9-10, John 3:16",
    },
    {
      title: "The Church",
      content:
        "We believe that the Church is the body of Christ, composed of all born-again believers. The local church is a community of believers organized for worship, fellowship, discipleship, and evangelism.",
      scripture: "1 Corinthians 12:27, Ephesians 4:11-16, Acts 2:42",
    },
    {
      title: "Baptism in Water",
      content:
        "We believe in baptism by immersion in water as an outward sign of an inward work of grace. It symbolizes the believer's identification with Christ in His death, burial, and resurrection.",
      scripture: "Romans 6:3-4, Matthew 28:19, Acts 8:36-39",
    },
    {
      title: "Baptism in the Holy Spirit",
      content:
        "We believe in the baptism in the Holy Spirit as a distinct experience subsequent to salvation, evidenced by speaking in tongues and empowering believers for witness and service.",
      scripture: "Acts 1:8, Acts 2:4, Acts 19:6",
    },
    {
      title: "Divine Healing",
      content:
        "We believe in divine healing as provided in the atonement of Christ. God heals the sick in response to believing prayer, and healing may be received through various means including prayer, laying on of hands, and anointing with oil.",
      scripture: "Isaiah 53:5, James 5:14-15, 1 Peter 2:24",
    },
    {
      title: "The Gifts of the Spirit",
      content:
        "We believe in the nine gifts of the Holy Spirit as listed in 1 Corinthians 12:8-10. These gifts are given by the Spirit for the edification of the church and are available to believers today.",
      scripture: "1 Corinthians 12:8-10, 1 Corinthians 14:1, Romans 12:6-8",
    },
    {
      title: "The Second Coming of Christ",
      content:
        "We believe in the personal, visible, and imminent return of Jesus Christ to rapture His church, followed by His second coming to establish His millennial kingdom on earth.",
      scripture: "1 Thessalonians 4:16-17, Revelation 19:11-16, Acts 1:11",
    },
    {
      title: "Eternal Judgment",
      content:
        "We believe in the resurrection of both the saved and the lost - the saved to eternal life in heaven and the lost to eternal punishment in hell. This judgment is based on one's relationship with Jesus Christ.",
      scripture: "John 5:28-29, Revelation 20:11-15, Matthew 25:46",
    },
  ]

  const coreValues = [
    {
      title: "Biblical Authority",
      description: "We hold the Bible as our ultimate authority for faith and practice",
      icon: "📖",
    },
    {
      title: "Prayer & Worship",
      description: "We prioritize prayer and worship as essential elements of our faith",
      icon: "🙏",
    },
    {
      title: "Evangelism",
      description: "We are committed to sharing the Gospel and making disciples",
      icon: "📢",
    },
    {
      title: "Holiness",
      description: "We strive to live holy lives that honor God in all we do",
      icon: "✨",
    },
    {
      title: "Unity",
      description: "We maintain unity in the body of Christ while celebrating diversity",
      icon: "🤝",
    },
    {
      title: "Service",
      description: "We serve God and others with love, compassion, and excellence",
      icon: "❤️",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Statement of Faith</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Our fundamental beliefs and doctrinal positions as a Pentecostal church
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Foundation</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            As a member of The Church of Pentecost, Living Faith Assembly adheres to fundamental Christian doctrines
            while embracing the Pentecostal experience. Our statement of faith reflects our commitment to biblical truth
            and the power of the Holy Spirit in the life of believers and the church.
          </p>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-semibold text-red-600 mb-4">Our Commitment</h3>
            <p className="text-gray-600 leading-relaxed">
              "We believe that the Bible is the inspired Word of God and our final authority for faith and practice. We
              are committed to preaching the full Gospel, which includes salvation, divine healing, baptism in the Holy
              Spirit, and the imminent return of Jesus Christ."
            </p>
          </div>
        </div>
      </section>

      {/* Doctrinal Beliefs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Our Doctrinal Beliefs</h2>

          <div className="space-y-8">
            {doctrinalBeliefs.map((belief, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">{belief.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{belief.content}</p>
                    <div className="bg-white rounded-lg p-4 border-l-4 border-red-600">
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold text-red-600">Scripture Reference: </span>
                        {belief.scripture}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Our Core Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pentecostal Distinctives */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Pentecostal Distinctives</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Spirit-Filled Living</h3>
              <p className="text-gray-600 mb-4">
                We believe in the baptism in the Holy Spirit as a distinct experience that empowers believers for
                witness and service.
              </p>
              <p className="text-sm text-gray-500 italic">
                "But you will receive power when the Holy Spirit comes on you; and you will be my witnesses..." - Acts
                1:8
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Divine Healing</h3>
              <p className="text-gray-600 mb-4">
                We believe that divine healing is available today through faith in Jesus Christ and is part of the
                Gospel message.
              </p>
              <p className="text-sm text-gray-500 italic">"By his wounds you have been healed." - 1 Peter 2:24</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Spiritual Gifts</h3>
              <p className="text-gray-600 mb-4">
                We believe in the operation of all nine gifts of the Holy Spirit in the church today for edification and
                ministry.
              </p>
              <p className="text-sm text-gray-500 italic">
                "Now to each one the manifestation of the Spirit is given for the common good." - 1 Corinthians 12:7
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Evangelistic Fervor</h3>
              <p className="text-gray-600 mb-4">
                We are passionate about evangelism and believe every believer is called to share the Gospel and make
                disciples.
              </p>
              <p className="text-sm text-gray-500 italic">"Go and make disciples of all nations..." - Matthew 28:19</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Statement */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Commitment to Truth</h2>
          <p className="text-xl leading-relaxed mb-8">
            We are committed to upholding these biblical truths and living them out in our daily lives. Our statement of
            faith serves as our guide for teaching, preaching, and church practice, ensuring that we remain faithful to
            God's Word.
          </p>

          <div className="bg-white bg-opacity-10 rounded-lg p-8 mb-8">
            <blockquote className="text-lg italic">
              "All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in
              righteousness, so that the servant of God may be thoroughly equipped for every good work."
            </blockquote>
            <cite className="text-yellow-300 font-semibold">- 2 Timothy 3:16-17</cite>
          </div>

          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/about/beliefs"
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Our Beliefs
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-3 px-8 rounded-lg transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
