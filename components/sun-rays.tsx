import { cn } from '@/lib/utils'

export function SunRays({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute aspect-square', className)}>
      <div className="sun-rays animate-spin-slow h-full w-full" />
    </div>
  )
}
