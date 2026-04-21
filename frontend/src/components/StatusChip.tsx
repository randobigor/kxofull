import { cn } from '@/lib/utils'

// Статусы клиента из Figma UI-Kit (node 22:23 → Statuses / Chip user)
export const CLIENT_STATUSES = {
  'new': { label: 'Новый клиент', bg: 'bg-blue-50', fg: 'text-blue-600' },
  'first-contact': { label: 'Первый контакт', bg: 'bg-purple-50', fg: 'text-purple-700' },
  'one-time': { label: 'Разовый', bg: 'bg-amber-100', fg: 'text-amber-600' },
  'repeat': { label: 'Повторный', bg: 'bg-pink-50', fg: 'text-pink-500' },
  'regular': { label: 'Постоянный', bg: 'bg-emerald-50', fg: 'text-emerald-600' },
  'dormant': { label: 'Спящий', bg: 'bg-cyan-100', fg: 'text-cyan-600' },
  'lost': { label: 'Потерянный', bg: 'bg-rose-50', fg: 'text-rose-500' },
  'blacklist': { label: 'Чёрный список', bg: 'bg-zinc-800', fg: 'text-white' },
  'agent': { label: 'Агент', bg: 'bg-amber-500', fg: 'text-white' },
  'vip': { label: 'VIP', bg: 'bg-purple-500', fg: 'text-white' },
  'normal': { label: 'Обычный', bg: 'bg-sky-500', fg: 'text-white' },
} as const

export type ClientStatus = keyof typeof CLIENT_STATUSES

type Props = {
  status: ClientStatus
  className?: string
}

export default function StatusChip({ status, className }: Props) {
  const { label, bg, fg } = CLIENT_STATUSES[status]
  return (
    <span
      className={cn(
        'inline-flex items-center h-7 px-3 rounded-full text-sm leading-5',
        bg,
        fg,
        className,
      )}
    >
      {label}
    </span>
  )
}
