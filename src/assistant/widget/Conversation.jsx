import { useEffect, useRef } from 'react'
import facts from '../facts/facts.json'
import { createAssistant } from '../core/assistant.js'
import { loadKnowledge } from '../core/knowledge/load.js'
import Bidi from './Bidi.jsx'
import QuestionForm from './QuestionForm.jsx'
import Reply from './Reply.jsx'
import { chipClass } from './styles.js'
import { useChat } from './useChat.js'

// This file, the facts and the core are one chunk, loaded when the panel first opens.
const knowledge = loadKnowledge(facts, { preview: import.meta.env.VITE_PREVIEW_FACTS === '1' })
const assistant = createAssistant(knowledge)

function Welcome({ t, lang, onAsk }) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-[25px] leading-[1.15] font-semibold tracking-tight text-balance">{t.heading}</h3>
        <p className="text-[15px] leading-normal text-muted">{t.intro}</p>
      </div>
      <div className="flex flex-col divide-y divide-line overflow-hidden rounded-[18px] bg-soft">
        {assistant.startChips(lang).map(({ id, text }) => (
          <button
            key={id}
            type="button"
            onClick={() => onAsk(text)}
            className="min-h-[52px] cursor-pointer px-4 text-start text-[15px] font-medium hover:underline focus-visible:-outline-offset-3!"
          >
            {text}
          </button>
        ))}
      </div>
    </>
  )
}

export default function Conversation({ t, lang, inputRef }) {
  const chat = useChat(assistant, lang)
  const log = useRef(null)
  const lastQuestion = useRef(null)
  const last = chat.turns.at(-1)

  // Shows the new question at the top, so that a long answer starts in view.
  useEffect(() => {
    if (lastQuestion.current) log.current.scrollTop = lastQuestion.current.offsetTop - 16
  }, [last?.id])

  function ask(question) {
    chat.ask(question)
    inputRef.current?.focus()
  }

  const inline = last?.reply.kind !== 'answer' // refusals and greetings show their chips in the message
  return (
    <>
      {knowledge.hasDrafts && (
        <p className="flex-none bg-sun px-5 py-2 text-[13px] font-medium text-on-sun">{t.preview}</p>
      )}
      <div
        ref={log}
        role="log"
        aria-label={t.title}
        tabIndex={0}
        data-lenis-prevent // the portfolio scrolls with Lenis, which would take the wheel
        className="relative flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto px-5 py-4 focus-visible:-outline-offset-3!"
      >
        {!last && <Welcome t={t} lang={lang} onAsk={ask} />}
        {chat.turns.map((turn) => (
          <div
            key={turn.id}
            ref={turn === last ? lastQuestion : undefined}
            lang={turn.reply.lang}
            dir={turn.reply.lang === 'ar' ? 'rtl' : 'ltr'}
            className="flex flex-col gap-3.5"
          >
            {turn.question && (
              <p
                dir="auto"
                className="max-w-[84%] self-end rounded-[20px] rounded-ee-[5px] bg-violet px-4 py-2.5 text-[15px] leading-snug font-medium wrap-anywhere text-on-violet"
              >
                {turn.question}
              </p>
            )}
            <Reply reply={turn.reply} onAsk={ask} />
            {turn === last && inline && <Chips chips={turn.reply.chips} lang={turn.reply.lang} onAsk={ask} />}
          </div>
        ))}
      </div>
      <div className="flex flex-none flex-col gap-3 px-5 pt-3 pb-4">
        {chat.topic && (
          <div className="flex items-center justify-between text-sm text-muted">
            <span>
              {t.topic} <bdi className="font-semibold text-ink">{knowledge.project(chat.topic.project).name}</bdi>
            </span>
            <button
              type="button"
              onClick={chat.clearTopic}
              className="min-h-9 cursor-pointer px-1 font-semibold text-link hover:underline"
            >
              {t.clearTopic}
            </button>
          </div>
        )}
        {last && !inline && <Chips chips={last.reply.chips.slice(0, 2)} lang={last.reply.lang} onAsk={ask} />}
        <QuestionForm t={t} inputRef={inputRef} onAsk={ask} />
      </div>
    </>
  )
}

function Chips({ chips, lang, onAsk }) {
  if (chips.length === 0) return null
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map(({ id, text, label = text }) => (
        <button key={id} type="button" onClick={() => onAsk(text)} className={chipClass} lang={lang} dir="auto">
          <Bidi text={label} lang={lang} />
        </button>
      ))}
    </div>
  )
}
