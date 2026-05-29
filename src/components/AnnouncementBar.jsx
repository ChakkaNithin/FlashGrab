const ITEMS = [
  'THE MOVEMENT',
  'GLOBAL FREE SHIPPING ON ALL ORDERS',
  'GRAB THE MOVEMENT',
  'GLOBAL FREE SHIPPING ON ALL ORDERS',
  'NEW ARRIVALS DROPPING NOW',
  'FREE RETURNS WITHIN 30 DAYS',
]

const text = ITEMS.join('  ·  ')
const doubled = `${text}  ·  ${text}  ·  `

export default function AnnouncementBar() {
  return (
    <div className="bg-brand-yellow text-brand-black overflow-hidden py-2.5 relative">
      <div className="marquee-track font-outfit font-semibold text-[11px] tracking-[0.15em] uppercase whitespace-nowrap">
        {[...Array(4)].map((_, i) => (
          <span key={i} className="pr-8">{doubled}</span>
        ))}
      </div>
    </div>
  )
}
