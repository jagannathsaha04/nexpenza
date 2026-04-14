import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { TrendingUp, LogIn } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useLogin } from '@/hooks/useAuth'

const schema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})
type FormValues = z.infer<typeof schema>

export default function LoginPage() {
  const login = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmitHandler = (data: FormValues) => {
    console.log('[LoginPage] Form submitted with:', data)
    console.log('[LoginPage] Calling login.mutate()...')
    login.mutate(data)
    console.log('[LoginPage] login.mutate() called, isPending:', login.isPending)
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb h-96 w-96 bg-accent/20 -top-32 -left-32" />
      <div className="orb h-64 w-64 bg-violet-400/10 bottom-0 right-0" />

      <div className="relative w-full max-w-sm animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 mb-4">
            <TrendingUp className="h-7 w-7 text-accent" />
          </div>
          <h1 className="font-display text-3xl font-bold text-text-primary tracking-tight">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-text-muted">Sign in to your Nexpenza account</p>
        </div>

        {/* Card */}
        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-5">
            <Input
              label="Username"
              placeholder="your_username"
              autoComplete="username"
              error={errors.username?.message}
              {...register('username')}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Button
              type="submit"
              className="w-full mt-2"
              size="lg"
              loading={login.isPending}
              icon={<LogIn className="h-4 w-4" />}
            >
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-text-muted">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-accent hover:text-accent-hover transition-colors"
            >
              Create one
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-text-muted">
          Nexpenza · Smart Expense Tracking
        </p>
      </div>
    </div>
  )
}
