import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="text-center animate-slide-up">
        <p className="text-8xl font-display font-bold text-accent/20">404</p>
        <h1 className="mt-4 text-2xl font-display font-bold text-text-primary">Page not found</h1>
        <p className="mt-2 text-sm text-text-muted">
          The page you're looking for doesn't exist or was moved.
        </p>
        <div className="mt-8">
          <Link to="/dashboard">
            <Button icon={<ArrowLeft className="h-4 w-4" />} size="lg">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
