interface WeekStripProps {
  completedDates: Set<string>
  days: { key: string; label: string }[]
}

function WeekStrip({ completedDates, days }: WeekStripProps) {
  return (
    <div className="week">
      {days.map((day) => (
        <div className={`day ${completedDates.has(day.key) ? 'done' : ''}`} key={day.key}>
          <span>{day.label}</span>
        </div>
      ))}
    </div>
  )
}

export default WeekStrip
