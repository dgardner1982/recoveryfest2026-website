import { Sun } from 'lucide-react'

const items = [
  'Free admission',
  'Fun & food',
  'Family friendly',
  'Valuable resources',
  'Connection',
  'All ages welcome',
]

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="font-heading text-2xl font-extrabold uppercase tracking-tight md:text-3xl">{item}</span>
          <Sun className="mx-8 h-6 w-6 shrink-0 md:mx-10" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

export function Marquee() {
  return (
    <div className="relative mt-20 md:mt-28" role="presentation">
      <div className="-rotate-1 scale-x-105 overflow-hidden bg-secondary py-4 text-secondary-foreground shadow-lg">
        <div className="animate-marquee flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  )
}
