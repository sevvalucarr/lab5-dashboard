import { useState } from 'react'
export default function StudentForm({ onAdd, existingStudents = [] }) {
  const [name, setName] = useState('')
  const [grade, setGrade] = useState('')
  const [error, setError] = useState('')

  const reset = () => {
    setName('')
    setGrade('')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()

    if (!trimmed) {
      setError('Name is required')
      return
    }
    const num = Number(grade)
    if (!Number.isFinite(num) || num < 0 || num > 100) {
      setError('Grade must be a number between 0 and 100')
      return
    }

    const exists = existingStudents.some(
      (s) => s.name.trim().toLowerCase() === trimmed.toLowerCase()
    )
    if (exists) {
      setError('A student with this name already exists')
      return
    }

    onAdd({ id: Date.now(), name: trimmed, grade: num })
    reset()
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input input-grade"
        type="number"
        placeholder="Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">Add</button>
      {error ? <span className="form-error">{error}</span> : null}
    </form>
  )
}
