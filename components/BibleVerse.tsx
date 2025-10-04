"use client"

import { useState, useEffect } from "react"

const bibleVerses = [
  {
    verse:
      "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, to give you hope and a future.",
    reference: "Jeremiah 29:11",
  },
  {
  verse: "For where two or three are gathered in my name, there am I among them.",
  reference: "Matthew 18:20",
},
{
  verse: "And let us consider how we may spur one another on toward love and good deeds, not giving up meeting together.",
  reference: "Hebrews 10:24-25",
},
{
  verse: "They devoted themselves to the apostles’ teaching and to fellowship, to the breaking of bread and to prayer.",
  reference: "Acts 2:42",
},
{
  verse: "Built on the foundation of the apostles and prophets, with Christ Jesus himself as the chief cornerstone.",
  reference: "Ephesians 2:20",
},
{
  verse: "And I tell you that you are Peter, and on this rock I will build my church, and the gates of Hades will not overcome it.",
  reference: "Matthew 16:18",
},

  {
    verse:
      "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    reference: "Proverbs 3:5-6",
  },

  {
    verse:
      "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    reference: "Romans 8:28",
  },
  {
    verse:
      "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    reference: "Joshua 1:9",
  },
  {
    verse:
      "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.",
    reference: "Psalm 23:1-3",
  },
  {
    verse:
      "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    reference: "Isaiah 40:31",
  },
  {
    verse:
      "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    reference: "Joshua 1:9",
  },
  {
    verse: "And my God will meet all your needs according to the riches of his glory in Christ Jesus.",
    reference: "Philippians 4:19",
  },
]

export default function BibleVerse() {
  const [currentVerse, setCurrentVerse] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)

      setTimeout(() => {
        setCurrentVerse((prev) => (prev + 1) % bibleVerses.length)
        setIsVisible(true)
      }, 500)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-8 md:py-12 bg-primary text-primary-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-500 ${isVisible ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}`}
        >
          <blockquote className="text-base md:text-lg font-light italic mb-3 leading-relaxed font-serif">
            "{bibleVerses[currentVerse].verse}"
          </blockquote>
          <cite className="text-primary-foreground/70 font-normal text-sm md:text-base not-italic">
            — {bibleVerses[currentVerse].reference}
          </cite>
        </div>

        <div className="flex justify-center mt-6 space-x-2">
          {bibleVerses.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentVerse(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index === currentVerse ? "bg-primary-foreground w-6" : "bg-primary-foreground/40"
              }`}
              aria-label={`Go to verse ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
