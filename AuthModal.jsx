import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { register as registerApi, login as loginApi } from '../api/client'
import { setAuth } from '../features/auth/authSlice'

const tabs = [
  { key: 'login', label: 'Login' },
  { key: 'signup', label: 'Sign up' },
]

export function AuthModal({ onClose, onSuccess }) {
  const dispatch = useDispatch()
  const [tab, setTab] = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [bio, setBio] = useState('')
  const [skillsText, setSkillsText] = useState('')

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setPhoto(file)
      const reader = new FileReader()
      reader.onload = () => setPhotoPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const emailVal = email.trim().toLowerCase()
    if (!emailVal) {
      setError('Email is required')
      return
    }

    if (!password) {
      setError('Password is required')
      return
    }

    setLoading(true)
    try {
      if (tab === 'signup') {
        if (!name.trim()) {
          setError('Name is required for sign up')
          setLoading(false)
          return
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters')
          setLoading(false)
          return
        }
        if (!photo) {
          setError('Profile photo is required for sign up')
          setLoading(false)
          return
        }

        const reader = new FileReader()
        const photoData = await new Promise((res) => {
          reader.onload = () => res(reader.result)
          reader.readAsDataURL(photo)
        })

        const payload = {
          name: name.trim(),
          email: emailVal,
          phone: phone.trim() || undefined,
          password,
          photoUrl: photoData,
          bio: bio.trim() || undefined,
          skills: skillsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        }

        const { data } = await registerApi(payload)
        localStorage.setItem('skillsphere_token', data.token)
        localStorage.setItem('skillsphere_user', JSON.stringify(data.user))
        dispatch(setAuth(data.user))
        onSuccess?.()
        onClose?.()
      } else {
        const { data } = await loginApi({ email: emailVal, password })
        localStorage.setItem('skillsphere_token', data.token)
        localStorage.setItem('skillsphere_user', JSON.stringify(data.user))
        dispatch(setAuth(data.user))
        onSuccess?.()
        onClose?.()
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (tab === 'signup' ? 'Failed to register' : 'Failed to login')
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
          aria-label="Close"
        >
          ×
        </button>
        <div className="mb-4 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setTab(t.key)
                setError('')
              }}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${
                tab === t.key ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
            {tab === 'signup' && (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Name *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Phone (optional)</span>
                  <input
                    type="number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Profile photo *</span>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-12 w-12 overflow-hidden rounded-full bg-slate-100">
                      {photoPreview ? (
                        <img src={photoPreview} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-lg text-slate-400">👤</span>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="text-sm file:rounded-lg file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-primary-700"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Bio</span>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={2}
                    placeholder="Short intro"
                    className="mt-1 w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Skills</span>
                  <input
                    type="text"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    placeholder="Java, Python, React"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
              </>
            )}
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email *</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Password *</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={tab === 'signup' ? 'Create a password' : 'Your password'}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {loading ? (tab === 'signup' ? 'Creating account...' : 'Logging in...') : tab === 'signup' ? 'Sign up' : 'Login'}
            </button>
          </form>
      </div>
    </div>
  )
}
