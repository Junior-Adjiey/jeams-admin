import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../api/axios"

function getList(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

export default function Students() {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadStudents = async () => {
      setIsLoading(true)
      setError("")

      try {
        const { data } = await api.get("/admin/students")
        setStudents(getList(data))
      } catch (requestError) {
        const message = requestError.response?.data?.message || "Unable to load students."
        setError(message)
      } finally {
        setIsLoading(false)
      }
    }

    loadStudents()
  }, [])

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Students</h1>

      {isLoading ? <p className="text-slate-500">Loading students...</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      {!isLoading && !error ? (
        <ul className="space-y-2">
          {students.map((student) => (
            <li key={student.id} className="rounded-lg border border-slate-200 bg-white p-3">
              <Link className="font-medium text-blue-600 hover:underline" to={`/students/${student.id}`}>
                {student.fullName || student.name || `Student #${student.id}`}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
