import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeConversation, selectActiveConversation } from '../features/chat/chatSlice'
import { selectUser } from '../features/auth/authSlice'
import { getConversation, sendMessage as sendMessageApi } from '../api/client'

export function ChatBox() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const active = useSelector(selectActiveConversation)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current?.scrollTo(0, listRef.current.scrollHeight)
  }, [messages])

  useEffect(() => {
    if (!active?.userId || !user?.id) {
      setMessages([])
      return
    }
    setLoading(true)
    getConversation(active.userId)
      .then((res) => setMessages(res.data || []))
      .catch(() => setMessages([]))
      .finally(() => setLoading(false))
  }, [active?.userId, user?.id])

  if (!active) return null

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim() || !user?.id) return
    const text = input.trim()
    setInput('')
    setMessages((prev) => [
      ...prev,
      { id: `temp-${Date.now()}`, from: user.id, to: active.userId, text, createdAt: Date.now() },
    ])
    try {
      await sendMessageApi({ to: active.userId, text })
    } catch {
      setMessages((prev) => prev.filter((m) => !m.id?.startsWith('temp-')))
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex h-[420px] w-[360px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-[380px]">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-primary-100">
            {active.userPhoto ? (
              <img
                src={active.userPhoto}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-semibold text-primary-700">
                {active.userName?.slice(0, 1) || 'H'}
              </span>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{active.userName}</p>
            <p className="text-[11px] text-slate-500">Chat</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => dispatch(closeConversation())}
          className="rounded-full p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-700"
          aria-label="Close chat"
        >
          <span className="text-lg leading-none">&times;</span>
        </button>
      </div>

      <div
        ref={listRef}
        className="flex-1 overflow-y-auto p-4 space-y-3"
      >
        {loading ? (
          <p className="text-center text-xs text-slate-500 py-4">Loading…</p>
        ) : messages.length === 0 ? (
          <p className="text-center text-xs text-slate-500 py-4">
            No messages yet. Say hello!
          </p>
        ) : (
          messages.map((m) => {
            const isMe = String(m.from) === String(user?.id || user?._id)
            return (
              <div
                key={m.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                    isMe
                      ? 'bg-primary-500 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            )
          })
        )}
      </div>

      <form onSubmit={handleSend} className="border-t border-slate-200 p-3">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-400"
          />
          <button
            type="submit"
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}
