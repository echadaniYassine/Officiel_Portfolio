// Turns any text into a plain, comparable form. Latin accents go away; Arabic
// letters keep their meaning, only spelling variants are folded.

export const MAX_LENGTH = 300

const CONTROL = /[\p{Cc}\p{Cf}\p{Co}\p{Cs}]/gu
const ARABIC_MARKS = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g // harakat and tatweel
const ACCENTED_LATIN = /[\u00c0-\u024f\u1e00-\u1eff]/g
const COMBINING = /[\u0300-\u036f]/g

/** Cleans what the visitor typed before anything else touches it. */
export function sanitize(text) {
  const clean = String(text ?? '').replace(CONTROL, ' ').replace(/\s+/g, ' ').trim()
  return Array.from(clean).slice(0, MAX_LENGTH).join('')
}

export function normalize(text) {
  return String(text ?? '')
    .normalize('NFKC')
    .replace(CONTROL, ' ')
    .replace(ARABIC_MARKS, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/ß/g, 'ss')
    .replace(ACCENTED_LATIN, (letter) => letter.normalize('NFD').replace(COMBINING, ''))
    .replace(COMBINING, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/\be-commerce\b/g, 'ecommerce')
    .replace(/c\+\+/g, 'cpp')
    .replace(/\bc#/g, 'csharp')
    .replace(/(^|\s)\.net\b/g, '$1dotnet')
    .replace(/([a-z])\.(js|io)\b/g, '$1$2') // node.js, next.js, three.js
    .replace(/([\u0621-\u064a])(?=[a-z0-9])|([a-z0-9])(?=[\u0621-\u064a])/g, '$1$2 ') // وReact
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}
