import { useState } from 'react'
import { CopyIcon, DownloadIcon, OutIcon } from './icons.jsx'
import { chipClass } from './styles.js'

const buttonClass = `${chipClass} inline-flex items-center gap-2`

/** A link that opens a new tab, unless it stays on the page that shows the widget. */
export function SmartLink({ href, t, className, children }) {
  if (new URL(href).origin === window.location.origin) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">({t.newTab})</span>
      <OutIcon />
    </a>
  )
}

/** Shows the address too, so it can still be copied by hand when the browser refuses. */
function CopyEmail({ href, t }) {
  const [state, setState] = useState('copy')
  const address = href.replace('mailto:', '')

  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setState('copied')
    } catch {
      setState('refused')
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={href} dir="ltr" className="text-[15px] font-medium text-link underline underline-offset-4">
        {address}
      </a>
      <button type="button" onClick={copy} className={buttonClass}>
        <CopyIcon />
        {t.email.copy}
      </button>
      <span role="status" className="text-sm text-muted">
        {state !== 'copy' && t.email[state]}
      </span>
    </div>
  )
}

/** What the visitor can do next: open a page, copy the email, download the CV. */
export default function Actions({ links, t }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ kind, href }) => {
        if (kind === 'email') return <CopyEmail key={href} href={href} t={t} />
        if (kind === 'cv') {
          return (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              <DownloadIcon />
              {t.links.cv}
              <span className="sr-only">({t.newTab})</span>
            </a>
          )
        }
        return (
          <SmartLink key={href} href={href} t={t} className={buttonClass}>
            {t.links[kind]}
          </SmartLink>
        )
      })}
    </div>
  )
}
