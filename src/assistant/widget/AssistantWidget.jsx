import { Component, lazy, Suspense, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ClearIcon, CloseIcon, Logo } from './icons.jsx'
import { LANGUAGES, STRINGS } from './strings.js'
import { useDialog } from './useDialog.js'
import { useMediaQuery } from './useMediaQuery.js'

const Conversation = lazy(() => import('./Conversation.jsx'))
const iconButton = 'flex size-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-soft'

/** Shows a message if the chunk cannot be downloaded, instead of breaking the page. */
class LoadBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const Notice = ({ children }) => <p role="status" className="flex-1 px-5 py-4 text-[15px]">{children}</p>

function LanguageSwitch({ lang, label, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-none rounded-[20px] border border-line p-0.5">
      {LANGUAGES.map(({ id, short, name }) => (
        <button
          key={id}
          type="button"
          lang={id}
          aria-label={`${short} ${name}`}
          aria-pressed={id === lang}
          onClick={() => onChange(id)}
          className={`size-9 cursor-pointer rounded-full text-[13px] font-semibold ${id === lang ? 'bg-ink text-paper' : 'hover:bg-soft'}`}
        >
          {short}
        </button>
      ))}
    </div>
  )
}

/**
 * The button and the panel. Reads the colours of the page through tokens.css.
 * `lang` is the language of the page. The visitor can pick another one in the panel.
 * `entrance` is optional: an animation that the page brings. It draws the logo in place of the
 * flat one, shows the panel in `open`, and hides it in `close`, which calls back when it is done.
 * `waiting` hides the button until that animation is ready.
 */
export default function AssistantWidget({ lang: pageLang = 'en', entrance = null, waiting = false }) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [chatId, setChatId] = useState(0) // a new id starts an empty conversation
  const launcherRef = useRef(null)
  const seatRef = useRef(null)
  const homeRef = useRef(null)
  const headingRef = useRef(null)
  const inputRef = useRef(null)
  const wasOpen = useRef(false)
  const phone = useMediaQuery('(max-width: 639px)')
  const { panel, onKeyDown } = useDialog({ open, modal: phone, onClose: close })
  const titleId = useId()
  const [picked, setPicked] = useState({ pageLang, lang: null })
  const chosen = (picked.pageLang === pageLang && picked.lang) || pageLang
  const lang = STRINGS[chosen] ? chosen : 'en'
  const direction = { lang, dir: lang === 'ar' ? 'rtl' : 'ltr' }
  const t = STRINGS[lang]

  // On a phone the panel hides the page, so it closes when a link goes to a section of that page.
  function onClick(event) {
    const link = event.target.closest('a[href]')
    if (phone && link && !link.target) close()
  }

  function close() {
    if (closing) return
    if (!entrance) return setOpen(false)
    setClosing(true)
    entrance.close(() => {
      setClosing(false)
      setOpen(false)
    })
  }

  useLayoutEffect(() => entrance?.attach({ launcher: launcherRef.current, seat: seatRef.current }), [entrance])
  useLayoutEffect(() => {
    if (open) entrance?.open({ panel: panel.current, home: homeRef.current })
  }, [open, entrance, panel])

  // Focus enters the panel when it opens, and goes back to the button when it closes.
  useEffect(() => {
    if (open) headingRef.current.focus()
    else if (wasOpen.current) launcherRef.current.focus({ preventScroll: true })
    wasOpen.current = open
  }, [open])

  return (
    <>
      <button
        ref={launcherRef}
        {...direction}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        style={{ visibility: open || waiting ? 'hidden' : undefined }}
        className="assistant group fixed right-3.5 bottom-4.5 z-50 flex h-16 cursor-pointer items-center rounded-[32px] font-body text-base font-semibold text-ink sm:right-8 sm:bottom-8"
      >
        {/* An entrance can grow the pill and fade the words in. */}
        <span className="absolute inset-x-0 inset-y-1 origin-right scale-x-(--pill,1) rounded-[28px] border border-line bg-surface shadow-[0_10px_34px_var(--glow)] group-hover:bg-soft rtl:origin-left" />
        <span className="relative ps-6 pe-1 opacity-(--word,1)">{t.title}</span>
        <span ref={seatRef} className="relative grid h-16 w-[92px] place-items-center">
          <Logo size={60} />
        </span>
      </button>
      {open && (
        <section
          ref={panel}
          {...direction}
          role="dialog"
          aria-modal={phone || undefined}
          aria-labelledby={titleId}
          aria-describedby={`${titleId}-about`}
          onKeyDown={onKeyDown}
          onClick={onClick}
          className={`assistant ${entrance ? '' : 'assistant-rise'} fixed inset-0 z-50 flex flex-col overflow-hidden bg-surface font-body text-ink sm:inset-auto sm:right-8 sm:bottom-8 sm:h-[min(680px,calc(100dvh-4rem))] sm:w-[400px] sm:rounded-[28px] sm:border sm:border-line sm:shadow-[0_24px_60px_var(--glow)]`}
        >
          <header className="flex flex-none flex-col gap-1.5 border-b border-line px-2.5 py-3">
            <div className="flex items-center gap-2.5 ps-2.5">
              <span ref={homeRef} className="flex-none">
                <Logo />
              </span>
              <h2 ref={headingRef} id={titleId} tabIndex={-1} className="flex-1 outline-none font-display text-lg leading-tight font-semibold tracking-[-0.01em]">{t.title}</h2>
              <div className="flex">
                <button type="button" aria-label={t.clear} onClick={() => setChatId(chatId + 1)} className={iconButton}>
                  <ClearIcon />
                </button>
                <button type="button" aria-label={t.close} onClick={close} className={iconButton}>
                  <CloseIcon />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 px-2.5">
              <p id={`${titleId}-about`} className="max-w-[230px] text-[13px] leading-snug text-muted">
                {t.disclosure}
              </p>
              <LanguageSwitch lang={lang} label={t.language} onChange={(id) => setPicked({ pageLang, lang: id })} />
            </div>
          </header>
          <LoadBoundary fallback={<Notice>{t.failed}</Notice>}>
            <Suspense fallback={<Notice>{t.loading}</Notice>}>
              <Conversation key={chatId} t={t} lang={lang} inputRef={inputRef} />
            </Suspense>
          </LoadBoundary>
        </section>
      )}
    </>
  )
}
