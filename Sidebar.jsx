import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const technicalItems = [
  'Java',
  'Python',
  'Artificial Intelligence',
  'Machine Learning',
  'Cloud Computing',
  'Data Science',
  'Prompt Engineer',
  'SAP',
  'Hrs',
]

const creativeItems = ['Photography', 'Editing', 'Arts', 'Animation']

export function Sidebar({ isOpen, onClose }) {
  if (!isOpen) return null
  const navigate = useNavigate()

  const sections = useMemo(
    () => [
      { key: 'technical', title: 'Technical', items: technicalItems },
      { key: 'creative', title: 'Creative', items: creativeItems },
    ],
    [],
  )

  const [openSections, setOpenSections] = useState(() => new Set(['technical']))

  function toggleSection(key) {
    setOpenSections((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function selectItem(item) {
    const focus = encodeURIComponent(item)
    navigate(`/skills?focus=${focus}`)
    onClose?.()
  }

  return (
    <div className="fixed inset-0 z-40 flex">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close categories sidebar"
        className="fixed inset-0 bg-slate-900/30"
        onClick={onClose}
      />

      {/* Panel */}
      <aside className="relative z-50 flex h-full w-64 flex-col border-r border-slate-200 bg-white/95 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">Categories</p>
            <p className="text-xs text-slate-500">
              Browse skills by area of focus
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close sidebar"
          >
            <span className="text-lg leading-none">&times;</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-2 text-sm">
            {sections.map((section) => {
              const isSectionOpen = openSections.has(section.key)
              return (
                <li key={section.key} className="rounded-lg">
                  <button
                    type="button"
                    onClick={() => toggleSection(section.key)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-medium text-slate-800 transition hover:bg-slate-100"
                    aria-expanded={isSectionOpen}
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                      {section.title}
                    </span>
                    <span className="text-slate-500">
                      {isSectionOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isSectionOpen && (
                    <div className="mt-1 pl-3">
                      {section.items.length === 0 ? (
                        <p className="px-3 py-2 text-xs text-slate-500">
                          No items yet.
                        </p>
                      ) : (
                        <ul className="space-y-1">
                          {section.items.map((item) => (
                            <li key={item}>
                              <button
                                type="button"
                                onClick={() => selectItem(item)}
                                className="flex w-full items-center rounded-lg px-3 py-2 text-left text-slate-700 transition hover:bg-primary-50 hover:text-primary-700"
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </div>
  )
}

