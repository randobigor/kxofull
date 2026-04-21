import { ArrowLeft, Pencil } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import StatusChip, { type ClientStatus } from '@/components/StatusChip'

type InfoRow = { label: string; value: string }

// TODO: fetch by :id from API
const client = {
  name: 'Алексей Петрович Соколов',
  initials: 'АС',
  statuses: ['regular', 'vip'] satisfies ClientStatus[],
  rows: [
    { label: 'ФИО', value: 'Алексей Петрович Соколов' },
    { label: 'Дата рождения', value: '14 марта 1988' },
    { label: 'Телефон', value: '+7 (903) 215-44-20' },
    { label: 'Email', value: 'sokolov.a@gmail.com' },
    { label: 'Телеграм тег', value: '@sokolov_a' },
    { label: 'Персональный номер', value: '221874-xyz' },
    { label: 'Дата регистрации', value: '02 ноября 2023' },
  ] satisfies InfoRow[],
}

export default function ClientProfilePage() {
  const navigate = useNavigate()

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

        <Button className="h-11 px-6 text-base rounded-xl">
          Записать на курс
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_772px] gap-8 items-start">
        <div className="flex flex-col gap-6 max-w-xl">
          <div className="size-24 rounded-full bg-primary/10 text-primary flex items-center justify-center text-3xl font-semibold">
            {client.initials}
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              {client.name}
            </h1>
            <div className="flex flex-wrap gap-2">
              {client.statuses.map((s) => (
                <StatusChip key={s} status={s} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 w-full">
          <div className="w-full rounded-2xl bg-card border border-border shadow-[0_0_20px_0_rgba(0,0,0,0.05)] p-6">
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
              {client.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-3 border-b border-neutral-200 last:border-b-0 text-base"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-foreground text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <button
            type="button"
            className="h-11 px-6 text-base text-destructive hover:opacity-70 transition-opacity rounded-xl"
          >
            Добавить в чёрный список
          </button>
        </div>
      </div>
    </div>
  )
}
