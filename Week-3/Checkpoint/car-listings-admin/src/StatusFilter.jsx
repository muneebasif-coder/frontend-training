import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce.js'

function StatusFilter({ status, onChange }) {
  const [text, setText] = useState(status)
  const query = useDebounce(text, 300).trim().toLowerCase()

  useEffect(() => {
    setText(status)
  }, [status])

  useEffect(() => {
    if (query !== status) onChange(query)
  }, [query])

  return (
    <label>
      Status <input value={text} placeholder="admin, moderator, user" onChange={e => setText(e.target.value)} />
    </label>
  )
}

export default StatusFilter
