import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Newsletter() {
  return (
    <section className="section bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-heading">STAY IN THE LOOP</h2>
          <p className="text-primary-foreground/80">
            Subscribe to get exclusive drops, early access, and special offers.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/50"
              required
            />
            <Button
              type="submit"
              className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
            >
              Subscribe
            </Button>
          </form>
          <p className="text-xs text-primary-foreground/60">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  )
}
