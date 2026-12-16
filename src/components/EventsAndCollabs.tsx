import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Sparkles, X, ZoomIn } from 'lucide-react'

interface EventItem {
  id: string
  tag: string
  title: string
  subtitle: string
  image: string
  objectPos?: string
}

const EVENTS_AND_COLLABS: EventItem[] = [
  {
    id: 'amazon-summit-booth',
    tag: 'Amazon Ads • Global Selling',
    title: 'Global Peak Season Ads Summit 2026',
    subtitle: 'IVORRA leadership representing the brand at Amazon’s flagship Global Peak Season Ads Summit.',
    image: '/images/event_amazon_summit.webp',
    objectPos: 'object-top',
  },
  {
    id: 'amazon-delegate-badge',
    tag: 'Official Delegate',
    title: 'Director — IVORRA',
    subtitle: 'Official Director delegate accreditation at the Amazon Ads & Global Selling Summit 2026.',
    image: '/images/event_amazon_badge.webp',
    objectPos: 'object-center',
  },
  {
    id: 'business-growth-seminar',
    tag: 'Quantum Leap Forum',
    title: 'Business Growth Seminar',
    subtitle: 'Strategic leadership participation at the Business Growth & Inner Circle Seminar.',
    image: '/images/event_growth_seminar.webp',
    objectPos: 'object-[62%_center]',
  },
  {
    id: 'amazon-summit-kit',
    tag: 'Summit Highlights',
    title: 'Amazon Peak Season Edition',
    subtitle: 'Curated executive workbook and strategy sessions from the 2026 Ads Summit.',
    image: '/images/event_amazon_kit.webp',
    objectPos: 'object-center',
  },
  {
    id: 'flipkart-gold-seller',
    tag: 'Flipkart Milestone',
    title: 'Certified Gold Seller — IVORRA',
    subtitle: 'Official Flipkart Marketplace Gold Seller recognition for excellence (Sep – Nov 2026).',
    image: '/images/event_flipkart_gold_seller.webp',
    objectPos: 'object-top',
  },
  {
    id: 'nla-award-portrait',
    tag: 'National Leaders Awards 2026',
    title: 'Excellence in Business Practices',
    subtitle: 'Mr. Ahmed (IVORRA) honored with the National Leaders Award for Excellence in Business Practices & Sustainable Growth.',
    image: '/images/event_nla_award_portrait.webp',
    objectPos: 'object-top',
  },
  {
    id: 'nla-trophy-cert',
    tag: 'NLA Conference 2026',
    title: 'Award Trophy & Citation',
    subtitle: 'Official National Leaders Awards trophy and certificate presented to Mr. Ahmed (IVORRA) in Gurugram.',
    image: '/images/event_nla_trophy_cert.webp',
    objectPos: 'object-center',
  },
  {
    id: 'nla-stage-ceremony',
    tag: 'Indian Excellence Awards',
    title: 'Awards Stage Felicitation',
    subtitle: 'IVORRA leadership honored alongside distinguished industry leaders at the National Leaders Awards 2026.',
    image: '/images/event_nla_stage.webp',
    objectPos: 'object-[68%_center]',
  },
  {
    id: 'nla-honoree-wall',
    tag: '12th December 2026 • Gurugram',
    title: 'Honoree Showcase Wall',
    subtitle: 'Featured among recognized national business leaders at the 2026 Excellence Awards.',
    image: '/images/event_nla_wall.webp',
    objectPos: 'object-top',
  },
]

export default function EventsAndCollabs() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)

  return (
    <section id="events" className="py-20 sm:py-24 bg-[#FAFAFA] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#B89758]" />
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] font-bold">
              Events &amp; Collaborations
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black tracking-tight leading-[1.14] mb-4">
            Industry Presence &amp; <span className="text-[#B89758]">Milestones.</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-700 font-normal leading-relaxed">
            Highlights from national e-commerce summits, brand growth forums, and strategic marketplace collaborations led by the IVORRA team.
          </p>
        </div>

        {/* Compact Event & Milestone Gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {EVENTS_AND_COLLABS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              onClick={() => setSelectedEvent(item)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover ${item.objectPos || 'object-center'} group-hover:scale-104 transition-transform duration-500`}
                  loading="lazy"
                  decoding="async"
                />

                {/* Subtle top-right zoom badge */}
                <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3 h-3" />
                </div>

                {/* Bottom Gradient & Title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-3 sm:p-3.5">
                  <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider text-[#B89758] font-bold mb-0.5">
                    <Sparkles className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{item.tag}</span>
                  </span>
                  <h3 className="text-xs sm:text-sm text-white font-bold tracking-tight leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-3 bg-white border-t border-gray-100 flex-1 flex items-center">
                <p className="text-[11px] text-gray-600 leading-snug line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal for Full Photo View */}
      <AnimatePresence>
        {selectedEvent && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white rounded-2xl p-4 sm:p-5 shadow-2xl border border-gray-200 overflow-hidden"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B89758]" />
                  <span className="text-xs uppercase tracking-wider font-bold text-gray-900">
                    {selectedEvent.tag}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-1.5 rounded-full text-gray-500 hover:text-gray-950 hover:bg-gray-100 transition-colors cursor-pointer"
                  aria-label="Close event photo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-gray-950 max-h-[70vh] flex items-center justify-center">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="pt-3">
                <h4 className="text-sm sm:text-base font-bold text-black">{selectedEvent.title}</h4>
                <p className="text-xs text-gray-600 mt-0.5">{selectedEvent.subtitle}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
