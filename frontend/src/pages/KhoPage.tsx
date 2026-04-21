import { useState } from 'react'
import { Button } from '@/components/ui/button'
import DateHourPanel from '@/components/DateHourPanel'
import KhoTable from '@/components/KhoTable'
import type { KhoRow } from '@/components/KhoTable'

const ROWS: KhoRow[] = [
  {
    id: '1',
    time: '11:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger, еще 1',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'not-passed',
    status: 'payment',
  },
  {
    id: '2',
    time: '12:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'not-passed',
    status: 'booked',
  },
  {
    id: '3',
    time: '13:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'not-passed',
    status: 'booked',
  },
  {
    id: '4',
    time: '16:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'passed',
    status: 'shooting',
    tone: 'warning',
  },
  {
    id: '5',
    time: '14:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'passed',
    status: 'payment',
    tone: 'warning',
  },
  {
    id: '6',
    time: '15:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'passed',
    status: 'ready',
    tone: 'warning',
  },
  {
    id: '7',
    time: '14:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'passed',
    status: 'shooting',
    tone: 'success',
  },
  {
    id: '8',
    time: '15:00',
    shooters: ['Леонид Ещенко'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger',
    caliber: '9x19 - 1',
    instructors: ['Андрей Барыкин'],
    doctor: 'passed',
    status: 'shooting',
    tone: 'success',
  },
  {
    id: '9',
    time: '13:00',
    shooters: ['Сергей Сандалов', 'Артем Петров', 'Кирилл Литейный'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger, еще 5',
    caliber: '9x19 - 1, еще 5',
    instructors: ['Андрей Барыкин'],
    doctor: 'not-passed',
    status: 'payment',
  },
  {
    id: '10',
    time: '14:00',
    shooters: ['Сергей Сандалов', 'Артем Петров', 'Кирилл Литейный'],
    courseTitle: 'Индивидуально',
    courseSubtitle: 'Индивидуально',
    weapon: 'Пистолет Beretta APX 9x19 Luger, еще 5',
    caliber: '9x19 - 1, еще 5',
    instructors: ['Андрей Барыкин', 'Павел Панов', 'Захар Портнов'],
    doctor: 'not-passed',
    status: 'payment',
  },
  {
    id: '11',
    time: '14:00',
    shooters: ['Сергей Сандалов', 'Артем Петров', 'Кирилл Литейный'],
    courseTitle: 'Без инструктора',
    courseSubtitle: 'Без инструктора',
    weapon: 'Пистолет Beretta APX 9x19 Luger, еще 5',
    caliber: '9x19 - 1, еще 5',
    instructors: ['Без инструктора'],
    doctor: 'not-passed',
    status: 'payment',
  },
]

export default function KhoPage() {
  const [hour, setHour] = useState<string | undefined>()

  return (
    <div className="px-6 py-8 w-full">
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight">
            Комната хранения оружия
          </h1>
          <p className="text-muted-foreground mt-2 text-base">Лист-заказ</p>
        </div>

        <Button
          variant="secondary"
          className="h-11 px-6 text-base rounded-xl bg-primary/10 text-primary hover:bg-primary/15"
        >
          Каталог оружия
        </Button>
      </div>

      <DateHourPanel
        date="13.01.2026"
        selectedHour={hour}
        onHourClick={setHour}
      />

      <div className="mt-8">
        <KhoTable rows={ROWS} />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <nav className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((p) => (
            <button
              key={p}
              className={
                p === 1
                  ? 'h-8 w-8 rounded-md bg-primary text-primary-foreground text-sm font-medium'
                  : 'h-8 w-8 rounded-md text-sm text-foreground hover:bg-muted'
              }
            >
              {p}
            </button>
          ))}
          <span className="px-1 text-muted-foreground">…</span>
          <button className="h-8 min-w-8 px-2 rounded-md text-sm text-foreground hover:bg-muted">
            103
          </button>
        </nav>
        <p className="text-sm text-muted-foreground">
          Показаны записи 1–10 из 1022
        </p>
      </div>
    </div>
  )
}
