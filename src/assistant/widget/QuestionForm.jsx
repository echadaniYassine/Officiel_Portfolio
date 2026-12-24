import { useId, useState } from 'react'
import { MAX_LENGTH } from '../core/text/normalize.js'
import { SendIcon } from './icons.jsx'

export default function QuestionForm({ t, inputRef, onAsk }) {
  const [text, setText] = useState('')
  const id = useId()
  const full = text.length >= MAX_LENGTH

  function submit(event) {
    event.preventDefault()
    onAsk(text)
    setText('')
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <label htmlFor={id} className="sr-only">
          {t.label}
        </label>
        <input
          ref={inputRef}
          id={id}
          type="text"
          dir="auto"
          autoComplete="off"
          enterKeyHint="send"
          maxLength={MAX_LENGTH}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t.placeholder}
          aria-describedby={`${id}-hint`}
          className={`h-12 min-w-0 flex-1 rounded-3xl border bg-surface px-[18px] text-base text-ink placeholder:text-muted ${full ? 'border-sun-text' : 'border-muted'}`}
        />
        <button
          type="submit"
          aria-label={t.send}
          className={`flex size-12 flex-none cursor-pointer items-center justify-center rounded-full ${text ? 'bg-violet text-on-violet' : 'bg-soft text-muted'}`}
        >
          <SendIcon />
        </button>
      </div>
      <div id={`${id}-hint`} className="flex justify-between gap-3 text-[13px] text-muted">
        <span role="status" className={full ? 'text-ink' : ''}>
          {full ? t.limit : t.privacy}
        </span>
        <span dir="ltr">
          {text.length}/{MAX_LENGTH}
        </span>
      </div>
    </form>
  )
}
