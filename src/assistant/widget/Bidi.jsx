import { Fragment } from 'react'

// A run of Latin words inside Arabic: "Tailwind CSS 4", "Next.js", "REST API".
const LATIN_RUN = /([A-Za-z](?:[A-Za-z0-9.#+_/ -]*[A-Za-z0-9#+])?)/

/** Isolates Latin names in Arabic text, so punctuation around them stays in place. */
export default function Bidi({ text, lang }) {
  if (lang !== 'ar') return text
  return text.split(LATIN_RUN).map((part, i) =>
    i % 2 === 1 ? (
      <bdi key={i} dir="ltr">
        {part}
      </bdi>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
