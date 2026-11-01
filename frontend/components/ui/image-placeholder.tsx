import { cn } from '@/lib/utils'

interface ImagePlaceholderProps {
  width: number
  height: number
  text?: string
  className?: string
}

export function ImagePlaceholder({ width, height, text = 'Product Image', className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn('flex items-center justify-center bg-muted text-muted-foreground', className)}
      style={{ width, height }}
    >
      <div className="text-center p-4">
        <div className="text-sm font-medium">{text}</div>
        <div className="text-xs mt-1">{width} x {height}</div>
      </div>
    </div>
  )
}
