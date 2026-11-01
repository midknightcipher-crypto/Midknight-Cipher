import { X } from 'lucide-react'
import { useState } from 'react'
import { brand } from '@/config/brand'
import Link from 'next/link'

interface AnnouncementBarProps {
  message?: string
  link?: string
  linkText?: string
}

export function AnnouncementBar({
  message = brand.announcement.message,
  link = '/shop',
  linkText = 'SHOP NOW',
}: AnnouncementBarProps) {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-accent text-accent-foreground">
      <div className="container-custom py-3">
        <div className="flex items-center justify-center gap-3 text-sm font-semibold tracking-wide">
          <span>{message}</span>
          {link && (
            <Link
              href={link}
              className="hover:underline underline-offset-2 decoration-2 transition-all"
            >
              {linkText}
            </Link>
          )}
          {brand.announcement.dismissible && (
            <button
              onClick={() => setIsVisible(false)}
              className="ml-2 p-1 hover:bg-accent-foreground/20 rounded-full transition-all duration-300 hover:scale-110 focus:outline-none"
              aria-label="Close announcement"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
