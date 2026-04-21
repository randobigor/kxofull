type Props = {
  title: string
}

export default function PlaceholderPage({ title }: Props) {
  return (
    <div className="px-6 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted-foreground mt-2">Экран в разработке</p>
    </div>
  )
}
