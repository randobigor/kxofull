import { ArrowLeft, LogOut, Pencil } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type InfoRow = { label: string; value: string }

// TODO: fetch current user from auth context
const me = {
  name: 'Игорь Вадимович Рахманов',
  role: 'Инструктор',
  initials: 'ИР',
  rows: [
    { label: 'ФИО', value: 'Игорь Вадимович Рахманов' },
    { label: 'Должность', value: 'Инструктор' },
    { label: 'Телефон', value: '+7 (985) 774-11-11' },
    { label: 'Email', value: 'rahmanov@mail.ru' },
    { label: 'Телеграм тег', value: '@rahmanov11' },
    { label: 'Персональный номер', value: '111431-abc' },
  ] satisfies InfoRow[],
}

const passwordSchema = z
  .object({
    current: z.string().min(1, 'Введите текущий пароль'),
    next: z.string().min(6, 'Минимум 6 символов'),
    confirm: z.string().min(1, 'Повторите новый пароль'),
  })
  .refine((v) => v.next === v.confirm, {
    message: 'Пароли не совпадают',
    path: ['confirm'],
  })

type PasswordValues = z.infer<typeof passwordSchema>

export default function MyProfilePage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { current: '', next: '', confirm: '' },
    mode: 'onBlur',
  })

  const onChangePassword = (values: PasswordValues) => {
    console.log('change-password', values)
    reset()
  }

  const onLogout = () => {
    // TODO: clear auth, then navigate
    navigate('/login')
  }

  return (
    <div className="px-6 py-8 w-full">
      <div className="flex items-center justify-between mb-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm text-foreground hover:opacity-70 transition-opacity"
        >
          <ArrowLeft className="size-4" />
          Назад
        </button>

        <Button
          variant="outline"
          onClick={onLogout}
          className="h-11 px-6 text-base rounded-xl text-destructive hover:text-destructive"
        >
          <LogOut className="size-4" />
          Выйти
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_772px] gap-8 items-start">
        <div className="flex flex-col gap-6 max-w-xl">
          <div className="size-24 rounded-full bg-primary/10 text-primary flex items-center justify-center text-3xl font-semibold">
            {me.initials}
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              {me.name}
            </h1>
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
              {me.role}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <section className="w-full rounded-2xl bg-card border border-border shadow-[0_0_20px_0_rgba(0,0,0,0.05)] p-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold leading-7">Информация</h2>
              <button
                type="button"
                aria-label="Редактировать"
                className="text-foreground hover:opacity-70 transition-opacity"
              >
                <Pencil className="size-5" />
              </button>
            </div>

            <dl className="flex flex-col">
              {me.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-3 border-b border-neutral-200 last:border-b-0 text-base"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-foreground text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="w-full rounded-2xl bg-card border border-border shadow-[0_0_20px_0_rgba(0,0,0,0.05)] p-6">
            <h2 className="text-xl font-semibold leading-7 mb-5">Смена пароля</h2>

            <form
              onSubmit={handleSubmit(onChangePassword)}
              className="space-y-4 max-w-md"
            >
              <div className="space-y-2">
                <Label htmlFor="current" className="text-muted-foreground">Текущий пароль</Label>
                <Input
                  id="current"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={!!errors.current}
                  className="h-11 text-base"
                  {...register('current')}
                />
                {errors.current && (
                  <p className="text-xs text-destructive">{errors.current.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="next" className="text-muted-foreground">Новый пароль</Label>
                <Input
                  id="next"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.next}
                  className="h-11 text-base"
                  {...register('next')}
                />
                {errors.next && (
                  <p className="text-xs text-destructive">{errors.next.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm" className="text-muted-foreground">Повторите новый пароль</Label>
                <Input
                  id="confirm"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.confirm}
                  className="h-11 text-base"
                  {...register('confirm')}
                />
                {errors.confirm && (
                  <p className="text-xs text-destructive">{errors.confirm.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 px-6 text-base rounded-xl"
              >
                Сохранить пароль
              </Button>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
