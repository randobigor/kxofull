import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { api, HttpError } from '@/lib/api'

const schema = z
  .object({
    password: z.string().min(6, 'Минимум 6 символов'),
    confirm: z.string().min(1, 'Подтвердите пароль'),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Пароли не совпадают',
    path: ['confirm'],
  })

type FormValues = z.infer<typeof schema>

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { password: '', confirm: '' },
    mode: 'onBlur',
  })

  const onSubmit = async (values: FormValues) => {
    try {
      await api.post('/api/auth/reset-password', {
        token,
        password: values.password,
        confirm: values.confirm,
      })
      navigate('/login', { replace: true })
    } catch (err) {
      const message =
        err instanceof HttpError ? err.message : 'Произошла ошибка. Попробуйте снова.'
      setError('root', { message })
    }
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-background">
        <div className="w-full max-w-md space-y-4">
          <p className="text-sm text-destructive">Недействительная ссылка для сброса пароля.</p>
          <Link to="/login" className="text-sm text-primary hover:underline">
            Вернуться ко входу
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-background">
      <div className="w-full max-w-md space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tight">Новый пароль</h1>
          <p className="text-muted-foreground text-base">
            Придумайте новый пароль для вашей учётной записи
          </p>
        </div>

        <div className="h-px bg-border" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-muted-foreground">Новый пароль</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              aria-invalid={!!errors.password}
              className="h-11 text-base"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm" className="text-muted-foreground">Повторите пароль</Label>
            <Input
              id="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              aria-invalid={!!errors.confirm}
              className="h-11 text-base"
              {...register('confirm')}
            />
            {errors.confirm && (
              <p className="text-xs text-destructive">{errors.confirm.message}</p>
            )}
          </div>

          {errors.root && (
            <p className="text-sm text-destructive">{errors.root.message}</p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 text-base"
          >
            {isSubmitting ? 'Сохранение...' : 'Сохранить пароль'}
          </Button>
        </form>
      </div>
    </div>
  )
}
