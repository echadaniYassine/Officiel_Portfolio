import Bidi from './Bidi.jsx'
import Actions, { SmartLink } from './Actions.jsx'
import { STRINGS } from './strings.js'

function Cite({ n, label }) {
  return (
    <span className="mx-1 inline-flex size-[19px] items-center justify-center rounded-full bg-sun align-[1px] text-xs leading-none font-bold text-on-sun">
      <span className="sr-only">{label} </span>
      {n}
    </span>
  )
}

// A Latin name at the end of an Arabic sentence: "وTailwind CSS."
const LAST_NAME = /\S*[A-Za-z][A-Za-z0-9.#+_/ -]*$/

/** Keeps the numbers on the same line as the last word before them. */
function Cited({ text, cites, label, lang }) {
  if (cites.length === 0) return <Bidi text={text} lang={lang} />
  // Cutting a Latin name in two would swap its words.
  const name = lang === 'ar' ? text.search(LAST_NAME) : -1
  const end = name === -1 ? text.lastIndexOf(' ') + 1 : name
  return (
    <>
      <Bidi text={text.slice(0, end)} lang={lang} />
      <span className="whitespace-nowrap">
        <Bidi text={text.slice(end)} lang={lang} />
        {cites.map((n) => (
          <Cite key={n} n={n} label={label} />
        ))}
      </span>
    </>
  )
}

function Sources({ sources, t }) {
  const row = 'flex min-h-11 items-center gap-2 px-3 py-1.5 text-sm text-ink'
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-[13px] text-muted">{sources.length > 1 ? t.sources : t.source}</p>
      <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-[14px] bg-soft">
        {sources.map(({ n, kind, label, href }) => {
          const kindName = t.sourceKinds[kind]
          const content = (
            <>
              <Cite n={n} label={t.source} />
              <bdi className="font-semibold">{label}</bdi>
              <span className="flex-1 text-muted">{kindName !== label && kindName}</span>
            </>
          )
          return (
            <li key={n}>
              {href ? (
                <SmartLink href={href} t={t} className={`${row} hover:underline`}>
                  {content}
                </SmartLink>
              ) : (
                <div className={row}>{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/**
 * One answer: its sentences, a project list if there is one, links and sources.
 * The links were checked against the allow-list when the facts were loaded.
 */
export default function Reply({ reply, onAsk }) {
  const t = STRINGS[reply.lang]
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 text-[15px] leading-relaxed">
        {reply.parts.map(({ text, cites }) => (
          <p key={text}>
            <Cited text={text} cites={cites} label={t.source} lang={reply.lang} />
          </p>
        ))}
      </div>
      {reply.items.length > 0 && (
        <ul className="flex flex-col gap-2 text-[15px] leading-normal">
          {reply.items.map(({ id, title, text, cite, question }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onAsk(question)}
                className="cursor-pointer py-0.5 font-semibold text-link underline underline-offset-4 hover:no-underline"
              >
                {title}
              </button>{' '}
              <Cited text={text} cites={[cite]} label={t.source} lang={reply.lang} />
            </li>
          ))}
        </ul>
      )}
      {reply.links.length > 0 && <Actions links={reply.links} t={t} />}
      {reply.sources.length > 0 && <Sources sources={reply.sources} t={t} />}
    </div>
  )
}
