import { Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

const HOURS = [
  '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00', '22:00', '23:00',
]

type Props = {
  date: string
  selectedHour?: string
  onDateClick?: () => void
  onHourClick?: (hour: string) => void
}

export default function DateHourPanel({
  date,
  selectedHour,
  onDateClick,
  onHourClick,
}: Props) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <button
        type="button"
        onClick={onDateClick}
        className="inline-flex items-center justify-between gap-3 h-11 px-4 rounded-xl bg-white border border-border text-base hover:border-neutral-400 transition-colors min-w-[180px]"
      >
        <span>{date}</span>
        <Calendar className="size-4 text-muted-foreground" />
      </button>

      <div className="flex items-center gap-2 flex-wrap">
        {HOURS.map((h) => {
          const isActive = h === selectedHour
          return (
            <button
              key={h}
              type="button"
              onClick={() => onHourClick?.(h)}
              className={cn(
                'h-11 px-4 rounded-xl border text-base transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-white border-border hover:border-neutral-400',
              )}
            >
              {h}
            </button>
          )
        })}
      </div>
    </div>
  )
}
