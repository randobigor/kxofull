import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { api, HttpError } from '@/lib/api'
import { useAuth } from '@/context/AuthContext'
import type { AuthUser } from '@/context/AuthContext'

const loginSchema = z.object({
  email: z.string().min(1, 'Введите email').email('Неверный формат email'),
  password: z.string().min(1, 'Введите пароль'),
})

type LoginFormValues = z.infer<typeof loginSchema>

interface LoginResponse {
  token: string
  user: AuthUser
}

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onBlur',
  })

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const data = await api.post<LoginResponse>('/api/auth/login', values)
      login(data.token, data.user)
      navigate('/', { replace: true })
    } catch (err) {
      const message =
        err instanceof HttpError ? err.message : 'Произошла ошибка. Попробуйте снова.'
      setError('root', { message })
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-background">
      <aside
        aria-hidden
        className="relative hidden lg:flex lg:flex-1 flex-col justify-between overflow-hidden bg-neutral-900 text-white p-12 xl:p-16"
      >
        <div />

        <div className="relative z-10 space-y-4 max-w-lg">
          <h2 className="text-4xl xl:text-5xl font-semibold leading-[1.1]">
            Учёт и выдача оружия.
          </h2>
          <p className="text-white/60 text-lg">
            Рабочее место сотрудника комнаты хранения оружия.
          </p>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-primary/40 blur-[140px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-24 h-[320px] w-[320px] rounded-full bg-sky-500/20 blur-[120px]"
        />
      </aside>

      <section className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md space-y-10">
          <div className="space-y-2">
            <h1 className="text-4xl font-semibold tracking-tight">Вход</h1>
            <p className="text-muted-foreground text-base">
              Войдите в систему учёта КХО
            </p>
          </div>

          <div className="h-px bg-border" />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-muted-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@762.ru"
                aria-invalid={!!errors.email}
                className="h-11 text-base"
                {...register('email')}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-muted-foreground">Пароль</Label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Забыли пароль?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={!!errors.password}
                className="h-11 text-base"
                {...register('password')}
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            {errors.root && (
              <p className="text-sm text-destructive">{errors.root.message}</p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 text-base mt-2"
            >
              {isSubmitting ? 'Вход...' : 'Войти'}
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
