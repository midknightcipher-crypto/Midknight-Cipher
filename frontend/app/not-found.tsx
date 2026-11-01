import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold">404</h1>
        <h2 className="text-2xl font-semibold">THIS DROP DOESN&apos;T EXIST.</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          The page you&apos;re looking for isn&apos;t here. It might have been moved, deleted, or never existed.
        </p>
        <Link href="/">
          <Button size="lg">BACK TO SHOP</Button>
        </Link>
      </div>
    </div>
  )
}
