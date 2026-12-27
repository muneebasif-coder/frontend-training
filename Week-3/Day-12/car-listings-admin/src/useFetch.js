import { useEffect, useState } from 'react'
import { api } from './api.js'

export function useFetch(url, select, client = api) {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setStatus('loading')
      try {
        const res = await client.get(url, { signal: controller.signal })
        setData(select(res.data))
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [url, select, client])

  return { data, setData, status }
}
