import StudentItem from './StudentItem.jsx'

export default function StudentList({ students, onDelete, searchTerm = '' }) {
  const hasSearch = Boolean(searchTerm.trim())

  if (students.length === 0) {
    if (hasSearch) {
      return (
        <p className="no-data">
          No students match “<em>{searchTerm}</em>”
        </p>
      )
    }
    return <p className="no-data">No students yet — use the form above.</p>
  }

  return (
    <ul className="student-list">
      {students.map((s) => (
        <StudentItem key={s.id} student={s} onDelete={onDelete} />
      ))}
    </ul>
  )
}
