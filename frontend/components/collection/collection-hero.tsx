import { ImagePlaceholder } from '@/components/ui/image-placeholder'

interface CollectionHeroProps {
  title: string
  description?: string
  imageUrl?: string
}

export function CollectionHero({ title, description, imageUrl }: CollectionHeroProps) {
  return (
    <div className="relative h-[60vh] min-h-[400px] bg-muted">
      {/* Background Image */}
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      ) : (
        <ImagePlaceholder width={1920} height={600} text={title} className="w-full h-full" />
      )}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white max-w-2xl px-4">
          <h1 className="text-display mb-4">{title}</h1>
          {description && (
            <p className="text-xl md:text-2xl font-light">{description}</p>
          )}
        </div>
      </div>
    </div>
  )
}
