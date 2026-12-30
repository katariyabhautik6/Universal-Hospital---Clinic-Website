import { useCallback, useEffect, useState } from 'react'
import { readStorage, removeStorage, subscribeStorage, writeStorage } from '@/utilities/storage'

/**
 * Type-safe LocalStorage hook synchronized across components and browser tabs.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readStorage<T>(key, initialValue))

  useEffect(() => {
    setValue(readStorage<T>(key, initialValue))
    return subscribeStorage(key, () => {
      setValue(readStorage<T>(key, initialValue))
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const setStoredValue = useCallback(
    (nextValue: T | ((previous: T) => T)) => {
      setValue((previous) => {
        const resolved =
          typeof nextValue === 'function'
            ? (nextValue as (prev: T) => T)(previous)
            : nextValue
        writeStorage(key, resolved)
        return resolved
      })
    },
    [key],
  )

  const clearValue = useCallback(() => {
    removeStorage(key)
    setValue(initialValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return [value, setStoredValue, clearValue] as const
}
