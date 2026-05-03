export function createStore(initialState) {
  let state = initialState
  const listeners = new Set()

  const getState = () => state

  const setState = (partial) => {
    const nextState = typeof partial === 'function' ? partial(state) : partial
    state = { ...state, ...nextState }
    listeners.forEach((listener) => listener(state))
  }

  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  return { getState, setState, subscribe }
}

export function createHook(store) {
  return (selector = (state) => state) => {
    const { getState, subscribe } = store
    const [, forceUpdate] = useReducer((c) => c + 1, 0)
    useEffect(() => subscribe(forceUpdate), [subscribe])
    return selector(getState())
  }
}

import { useReducer, useEffect } from 'react'
