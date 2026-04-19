import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { logout, selectUser } from '../features/auth/authSlice'
import { selectFeedPosts } from '../features/feed/feedSlice'
import { selectUnreadCount } from '../features/notifications/notificationsSlice'

const navLinkBase =
  'inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors'

export function Navbar({ onToggleSidebar }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectUser)
  const posts = useSelector(selectFeedPosts)
  const unreadNotifications = useSelector(selectUnreadCount)

  const myPosts = posts.filter((p) => String(p.authorId) === String(user?.id || user?._id))

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
    setIsProfileOpen(false)
  }

  return (
    <header className="border-b bg-white/70 backdrop-blur-sm">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open categories sidebar"
            onClick={() => onToggleSidebar?.()}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700"
          >
            <span className="flex flex-col items-center justify-center gap-0.5">
              <span className="block h-0.5 w-4 rounded-full bg-current" />
              <span className="block h-0.5 w-4 rounded-full bg-current" />
              <span className="block h-0.5 w-4 rounded-full bg-current" />
            </span>
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-white font-semibold">
              SS
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                SkillSphere
              </p>
              <p className="text-xs text-slate-500">
                Grow and showcase your skills
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/skills"
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              Skills
            </NavLink>
            
            <NavLink
              to="/create-post"
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              Create Post
            </NavLink>
            <NavLink
              to="/notifications"
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              <span className="flex items-center gap-1.5">
                <span>Notifications</span>
                {unreadNotifications > 0 && (
                  <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary-600 px-1 text-[11px] font-semibold text-white">
                    {unreadNotifications}
                  </span>
                )}
              </span>
            </NavLink>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen((previous) => !previous)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm transition hover:border-primary-300 hover:bg-primary-50"
            >
              {user?.photoUrl ? (
                <img
                  src={user.photoUrl}
                  alt={user.name}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-xs font-semibold text-white">
                  {user?.name?.slice(0, 1)?.toUpperCase() || 'U'}
                </span>
              )}
              <span className="hidden text-xs font-medium text-slate-700 sm:inline">
                {user?.name}
              </span>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 text-xs shadow-xl sm:w-80">
                <div className="flex items-start gap-2">
                  {user?.photoUrl ? (
                    <img
                      src={user.photoUrl}
                      alt={user.name}
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-sm font-semibold text-white">
                      {user?.name?.slice(0, 1)?.toUpperCase() || 'U'}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {user?.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {user?.email}
                    </p>
                    <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                    [
                      navLinkBase,
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-slate-600 hover:bg-slate-100',
                      ].join(' ')
                    }
                    >
                        Edit Profile
                    </NavLink>
                    {user?.skills?.length ? (
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {user.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-medium text-primary-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {user?.bio ? (
                      <p className="mt-1 text-xs text-slate-600">
                        {user.bio}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-2">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Posts you&apos;ve added
                  </p>
                  <div className="mt-1 max-h-40 space-y-1.5 overflow-y-auto pr-1">
                    {myPosts.length === 0 ? (
                      <p className="text-[11px] text-slate-500">
                        You haven&apos;t added any posts yet.
                      </p>
                    ) : (
                      myPosts.map((post) => (
                        <div
                          key={post.id}
                          className="rounded-lg bg-white px-2 py-1.5 shadow-sm"
                        >
                          <p className="truncate text-[11px] font-semibold text-slate-900">
                            {post.title}
                          </p>
                          {post.skills?.length ? (
                            <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-600">
                              Skills:{' '}
                              {post.skills
                                .slice(0, 3)
                                .join(', ')
                                .toString()}
                              {post.skills.length > 3 ? '…' : ''}
                            </p>
                          ) : null}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-3 border-t border-slate-200 pt-3">
                  
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
