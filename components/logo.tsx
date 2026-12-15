import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({
  variant = 'dark',
  className,
  priority = false,
}: {
  variant?: 'dark' | 'light'
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src={variant === 'light' ? '/images/logo-light.png' : '/images/logo-dark.png'}
      alt="Recovery Fest"
      width={1648}
      height={1452}
      priority={priority}
      className={cn('h-auto w-auto', className)}
    />
  )
}
