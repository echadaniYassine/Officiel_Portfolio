import { useReducer } from 'react'

// The conversation lives in this state only. Nothing is written to storage.
const EMPTY = { turns: [], topic: null, lang: null }

function reduce(state, action) {
  switch (action.type) {
    case 'asked': {
      const { question, reply, uiLang } = action
      const turns = reply.kind === 'reset' ? [] : state.turns
      const turn = { id: (state.turns.at(-1)?.id ?? 0) + 1, question, reply }
      return { turns: [...turns, turn], topic: reply.topic, lang: { ui: uiLang, spoken: reply.lang } }
    }
    case 'topic cleared':
      return { ...state, topic: null }
    default:
      throw new Error(`Unknown action "${action.type}"`)
  }
}

export function useChat(assistant, uiLang) {
  const [state, dispatch] = useReducer(reduce, EMPTY)
  // The language of the last question, until the visitor picks another in the header.
  const current = state.lang?.ui === uiLang ? state.lang.spoken : uiLang
  return {
    ...state,
    ask(question) {
      const reply = assistant.ask(question, { lang: current, topic: state.topic })
      dispatch({ type: 'asked', question: question.trim(), reply, uiLang })
    },
    clearTopic: () => dispatch({ type: 'topic cleared' }),
  }
}
