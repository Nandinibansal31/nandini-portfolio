import { useCounter } from '../../hooks/useCounter'

export default function AchievementStat({ value, suffix, label, color, format, inView }) {
  const count = useCounter(value, 2200, inView)

  const display = format ? count.toLocaleString() : count

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-black mb-3" style={{ color }}>
        {display}
        <span className="text-2xl">{suffix}</span>
      </div>
      <div className="text-sm text-[#64748B]">{label}</div>
    </div>
  )
}
