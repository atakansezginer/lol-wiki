import { useEffect, useState } from 'react'

// custom hook: runs an async api function and tracks loading / error
export default function useFetch(apiFunction, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)

    apiFunction()
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch((err) => {
        if (!ignore) setError(err.message || 'Failed to load data')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    // if the component changes before the request ends, ignore the old answer
    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}
