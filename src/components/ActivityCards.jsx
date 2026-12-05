import { activities } from '../content/activities.js'

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const activityIcons = {
  'thi-thang-dai': (
    <svg {...iconProps}>
      <path d="M2.5 8.5h19v4h-19zM10 8.5v4m4-4v4M10 12.5 8 21l4-3 4 3-2-8.5" />
    </svg>
  ),
  'bieu-dien-vo-thuat': (
    <svg {...iconProps}>
      <path d="M2.5 20.5h19M5 16.5l2-3 2 2 2-1M19 16.5l-2-3-2 2-2-1" />
      <circle cx="8" cy="9.5" r="1.7" />
      <circle cx="16" cy="9.5" r="1.7" />
      <path d="m12 2 .55 1.45L14 4l-1.45.55L12 6l-.55-1.45L10 4l1.45-.55z" />
    </svg>
  ),
  'hoat-dong-ngoai-khoa': (
    <svg {...iconProps}>
      <circle cx="18" cy="5.5" r="2" />
      <path d="m2 20 7-10 4 5 3-4 6 9H2Zm5 0 3-4 3 4" />
    </svg>
  ),
}

export default function ActivityCards() {
  return (
    <div className="activity-grid">
      {activities.map(({ id, title, description }) => (
        <a className="activity-card" key={id} href={`./hoat-dong.html#${id}`}>
          <span className="activity-icon" aria-hidden="true">{activityIcons[id]}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </a>
      ))}
    </div>
  )
}
