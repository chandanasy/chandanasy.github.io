import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/site.js'

function EnvelopeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export default function MessageWidget() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const panelRef = useRef(null)
  const launcherRef = useRef(null)
  const firstFieldRef = useRef(null)
  const mounted = useRef(false)

  const endpoint = profile.messageEndpoint

  // Move focus into the panel on open; back to the launcher on close.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    if (open) firstFieldRef.current?.focus()
    else launcherRef.current?.focus()
  }, [open])

  // Escape to close, click outside to dismiss.
  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    function onPointerDown(e) {
      if (
        !panelRef.current?.contains(e.target) &&
        !launcherRef.current?.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  function reset() {
    setStatus('idle')
    setName('')
    setEmail('')
    setMessage('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        })
        setStatus(res.ok ? 'sent' : 'error')
      } catch {
        setStatus('error')
      }
      return
    }

    // No endpoint configured — hand off to the visitor's email client.
    const subject = encodeURIComponent(`Message from ${name.trim()}`)
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` <${email.trim()}>` : ''}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <div className="msg">
      {open && (
        <div
          className="msg-panel"
          ref={panelRef}
          role="dialog"
          aria-labelledby="msg-heading"
        >
          <div className="msg-head">
            <h2 id="msg-heading" className="msg-title">
              Leave a message
            </h2>
            <button
              type="button"
              className="msg-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>

          {status === 'sent' ? (
            <div className="msg-done">
              <p>
                {endpoint
                  ? 'Thanks — your message is on its way.'
                  : 'Opening your email app…'}
              </p>
              {!endpoint && (
                <p className="msg-fallback">
                  Nothing happened? Write to{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}
              <button type="button" className="msg-again" onClick={reset}>
                Send another
              </button>
            </div>
          ) : (
            <form className="msg-form" onSubmit={handleSubmit}>
              <label className="msg-field">
                <span className="msg-label">Name</span>
                <input
                  ref={firstFieldRef}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </label>
              <label className="msg-field">
                <span className="msg-label">
                  Email <span className="msg-opt">(optional)</span>
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>
              <label className="msg-field">
                <span className="msg-label">Message</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </label>

              {status === 'error' && (
                <p className="msg-error">
                  Something went wrong. You can email me directly at {profile.email}.
                </p>
              )}

              <button type="submit" className="msg-send" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send'}
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        className="msg-launcher"
        ref={launcherRef}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close message form' : 'Leave a message'}
      >
        {open ? <CloseIcon /> : <EnvelopeIcon />}
      </button>
    </div>
  )
}
