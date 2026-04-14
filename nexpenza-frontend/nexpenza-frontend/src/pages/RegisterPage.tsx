import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { TrendingUp, UserPlus } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useRegister } from '@/hooks/useAuth'

const schema = z.object({
  username: z
    .string()
    .min(3, 'At least 3 characters')
    .max(30, 'Too long')
    .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, underscores'),
  password: z.string().min(6, 'At least 6 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type FormValues = z.infer<typeof schema>

export default function RegisterPage() {
  const register_ = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden">
      <div className="orb h-96 w-96 bg-accent/15 -top-32 -right-32" />
      <div className="orb h-64 w-64 bg-violet-400/10 bottom-0 left-0" />

      <div className="relative w-full max-w-sm animate-slide-up">
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 mb-4">
            <TrendingUp className="h-7 w-7 text-accent" />
          </div>
          <h1 className="font-display text-3xl font-bold text-text-primary tracking-tight">
            Get started
          </h1>
          <p className="mt-2 text-sm text-text-muted">Create your free Nexpenza account</p>
        </div>

        <div className="card p-8">
          <form
            onSubmit={handleSubmit((d) => {
              console.log('[RegisterPage] Form submitted with:', { username: d.username, password: '***' })
              register_.mutate({ username: d.username, password: d.password })
            })}
            className="space-y-5"
          >
            <Input
              label="Username"
              placeholder="john_doe"
              autoComplete="username"
              error={errors.username?.message}
              hint="Letters, numbers and underscores only"
              {...register('username')}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
            <Button
              type="submit"
              className="w-full mt-2"
              size="lg"
              loading={register_.isPending}
              icon={<UserPlus className="h-4 w-4" />}
            >
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-text-muted">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-accent hover:text-accent-hover transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
