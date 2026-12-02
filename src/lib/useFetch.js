import { useEffect, useState } from 'react'

// Pobiera dane z API. Zwraca { data, loading, error }.
export function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    let cancelled = false
    setState({ data: null, loading: true, error: null })
    fetch(url, { credentials: 'same-origin' })
      .then(async (res) => {
        const data = await res.json().catch(() => null)
        if (!res.ok) throw Object.assign(new Error(data?.error || `Błąd ${res.status}`), { status: res.status })
        return data
      })
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ data: null, loading: false, error }))
    return () => {
      cancelled = true
    }
  }, [url])

  return state
}
