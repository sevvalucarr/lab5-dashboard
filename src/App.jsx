import { useMemo, useState } from 'react'
import './styles/lab-styles.css'
import StudentForm from './components/StudentForm.jsx'
import StudentControls from './components/StudentControls.jsx'
import StudentList from './components/StudentList.jsx'

const initialStudents = [
  { id: 1, name: 'Yusuf', grade: 100 },
  { id: 2, name: 'Akif', grade: 10 },
  { id: 3, name: 'Cengiz', grade: 99 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)

  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('desc')

  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent])
  }

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id))
  }

  const toggleSort = () => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
  }

  const visibleStudents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    let list = students

    
    if (filter === 'pass') {
      list = list.filter((s) => s.grade >= 60)
    } else if (filter === 'fail') {
      list = list.filter((s) => s.grade < 60)
    }

    
    if (term) {
      list = list.filter((s) => s.name.toLowerCase().includes(term))
    }

    
    const sorted = [...list].sort((a, b) => {
      if (sortOrder === 'desc') return b.grade - a.grade
      return a.grade - b.grade
    })

    return sorted
  }, [students, filter, searchTerm, sortOrder])

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>
      <StudentForm onAdd={addStudent} existingStudents={students} />
      <StudentControls
        filter={filter}
        onFilterChange={setFilter}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortOrder={sortOrder}
        onToggleSort={toggleSort}
      />
      <StudentList
        students={visibleStudents}
        onDelete={deleteStudent}
        searchTerm={searchTerm}
      />
    </div>
  )
}

export default App
