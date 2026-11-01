import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface EditorialSectionProps {
  title: string
  description?: string
  imageUrl?: string
  ctaText?: string
  ctaLink?: string
  reverse?: boolean
}

export function EditorialSection({
  title,
  description,
  imageUrl,
  ctaText = 'EXPLORE',
  ctaLink = '/shop',
  reverse = false,
}: EditorialSectionProps) {
  return (
    <section className="section relative overflow-hidden">
      <div className="container-custom">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          {/* Image */}
          <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden group">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <ImagePlaceholder width={800} height={1000} text={title} className="w-full h-full" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="space-y-8 lg:space-y-10">
            <div className="animate-[fadeInUp_0.8s_ease-out]">
              <span className="inline-block text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">
                EDITORIAL
              </span>
              <h2 className="text-heading mb-4 leading-tight">{title}</h2>
              {description && (
                <p className="text-body text-lg leading-relaxed max-w-xl">
                  {description}
                </p>
              )}
            </div>
            {ctaText && (
              <div className="animate-[fadeInUp_1s_ease-out]">
                <Link href={ctaLink}>
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
                  >
                    {ctaText}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
