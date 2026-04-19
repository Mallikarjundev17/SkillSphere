import { Link } from 'react-router-dom'

export function SkillCard({ skill }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white/70 overflow-hidden shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {skill.imageUrl && (
        <div className="h-36 w-full overflow-hidden bg-slate-100">
          <img
            src={skill.imageUrl}
            alt={skill.name}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="p-4">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {skill.name}
            </h3>
            <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-primary-600">
              {skill.category}
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
            {skill.level}
          </span>
        </div>
        {skill.description ? (
          <p className="mt-2 text-sm text-slate-600 line-clamp-2">
            {skill.description}
          </p>
        ) : null}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {skill.tags?.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-medium text-primary-700"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/skills/${skill.id}`}
          className="text-xs font-medium text-primary-600 hover:text-primary-700"
        >
          View details →
        </Link>
      </div>
      </div>
    </article>
  )
}

