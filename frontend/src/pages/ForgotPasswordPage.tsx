import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { api, HttpError } from '@/lib/api'
import { useState } from 'react'

const schema = z.object({
  email: z.string().min(1, 'Введите email').email('Неверный формат email'),
})

type FormValues = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
    mode: 'onBlur',
  })

  const onSubmit = async (values: FormValues) => {
    try {
      await api.post('/api/auth/forgot-password', values)
      setSent(true)
    } catch (err) {
      const message =
        err instanceof HttpError ? err.message : 'Произошла ошибка. Попробуйте снова.'
      setError('root', { message })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-background">
      <div className="w-full max-w-md space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tight">Сброс пароля</h1>
          <p className="text-muted-foreground text-base">
            Укажите email — мы отправим ссылку для сброса пароля
          </p>
        </div>

        <div className="h-px bg-border" />

        {sent ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Если указанный email зарегистрирован в системе, на него будет отправлена ссылка для сброса пароля.
            </p>
            <Link to="/login" className="text-sm text-primary hover:underline">
              Вернуться ко входу
            </Link>
          </div>
        ) : (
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

            {errors.root && (
              <p className="text-sm text-destructive">{errors.root.message}</p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 text-base"
            >
              {isSubmitting ? 'Отправка...' : 'Отправить ссылку'}
            </Button>

            <Link
              to="/login"
              className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Вернуться ко входу
            </Link>
          </form>
        )}
      </div>
    </div>
  )
}
