import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'

interface HeroProps {
  title?: string
  subtitle?: string
  ctaText?: string
  ctaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  imageUrl?: string
}

export function Hero({
  title = 'ENTER THE NIGHT',
  subtitle = 'Modern essentials for those who move differently.',
  ctaText = 'SHOP THE DROP',
  ctaLink = '/collections/new-drop',
  secondaryCtaText = 'EXPLORE COLLECTION',
  secondaryCtaLink = '/shop',
  imageUrl,
}: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-background overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Hero background"
            className="w-full h-full object-cover scale-105 animate-[scale_10s_ease-in-out_infinite]"
          />
        ) : (
          <ImagePlaceholder width={1920} height={1080} text="Hero Campaign" className="w-full h-full" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <div className="animate-[fadeInUp_1s_ease-out]">
            <span className="inline-block text-accent text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Drop 001
            </span>
            <h1 className="font-display text-foreground mb-6 text-6xl md:text-7xl lg:text-8xl leading-[0.85] uppercase tracking-tight">
              {title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 font-light leading-relaxed max-w-xl">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={ctaLink}>
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                  {ctaText}
                </Button>
              </Link>
              {secondaryCtaText && (
                <Link href={secondaryCtaLink}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-border text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
                  >
                    {secondaryCtaText}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
