import { cn } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

type ShooterStatus = 'payment' | 'booked' | 'shooting' | 'ready'

const SHOOTER_STATUSES: Record<
  ShooterStatus,
  { label: string; className: string }
> = {
  payment: { label: 'На оплате', className: 'bg-purple-50 text-purple-700' },
  booked: { label: 'Запись', className: 'bg-sky-100 text-sky-700' },
  shooting: { label: 'Стреляет', className: 'bg-rose-100 text-rose-600' },
  ready: {
    label: 'Готов к стрельбе',
    className: 'bg-violet-100 text-violet-700',
  },
}

type DoctorStatus = 'passed' | 'not-passed'
type RowTone = 'default' | 'warning' | 'success'

export type KhoRow = {
  id: string
  time: string
  shooters: string[]
  courseTitle: string
  courseSubtitle: string
  weapon: string
  caliber: string
  instructors: string[]
  doctor: DoctorStatus
  status: ShooterStatus
  tone?: RowTone
}

const ROW_TONE: Record<RowTone, string> = {
  default: '',
  warning: 'bg-amber-50/60',
  success: 'bg-emerald-50/60',
}

const COLUMNS = [
  'Время',
  'Имя стрелка',
  'Название курса',
  'Используемое оружие',
  'Калибр и патроны',
  'Инструктор',
  'Врач',
  'Статус стрелка',
]

export default function KhoTable({ rows }: { rows: KhoRow[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border">
            {COLUMNS.map((label) => (
              <TableHead
                key={label}
                className="h-11 px-4 text-[11px] font-medium uppercase tracking-wide text-muted-foreground"
              >
                {label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.map((row) => {
            const status = SHOOTER_STATUSES[row.status]
            return (
              <TableRow
                key={row.id}
                className={cn(
                  'border-border',
                  ROW_TONE[row.tone ?? 'default'],
                )}
              >
                <TableCell className="px-4 py-4 text-sm text-foreground align-top">
                  {row.time}
                </TableCell>

                <TableCell className="px-4 py-4 text-sm text-foreground align-top">
                  {row.shooters.map((s) => (
                    <div key={s}>{s}</div>
                  ))}
                </TableCell>

                <TableCell className="px-4 py-4 align-top">
                  <div className="text-sm font-semibold text-foreground">
                    {row.courseTitle}
                  </div>
                  <div className="text-sm italic text-muted-foreground">
                    {row.courseSubtitle}
                  </div>
                </TableCell>

                <TableCell className="px-4 py-4 text-sm text-foreground align-top">
                  {row.weapon}
                </TableCell>

                <TableCell className="px-4 py-4 text-sm text-foreground align-top">
                  {row.caliber}
                </TableCell>

                <TableCell className="px-4 py-4 text-sm text-foreground align-top">
                  {row.instructors.map((i) => (
                    <div key={i}>{i}</div>
                  ))}
                </TableCell>

                <TableCell className="px-4 py-4 align-top">
                  <span
                    className={cn(
                      'text-sm',
                      row.doctor === 'passed'
                        ? 'text-emerald-600'
                        : 'text-amber-600',
                    )}
                  >
                    {row.doctor === 'passed' ? 'Пройден' : 'Не пройден'}
                  </span>
                </TableCell>

                <TableCell className="px-4 py-4 align-top">
                  <span
                    className={cn(
                      'inline-flex items-center h-7 px-3 rounded-full text-sm leading-5',
                      status.className,
                    )}
                  >
                    {status.label}
                  </span>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
