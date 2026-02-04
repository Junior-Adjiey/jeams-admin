import { useEffect, useMemo, useState } from "react"
import api from "../api/axios"
import StatCard from "../components/StatCard"

function getList(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

export default function Dashboard() {
  const [students, setStudents] = useState([])
  const [companies, setCompanies] = useState([])
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const [studentsRes, companiesRes, contactsRes] = await Promise.all([
          api.get("/admin/students"),
          api.get("/admin/companies"),
          api.get("/admin/contacts"),
        ])

        setStudents(getList(studentsRes.data))
        setCompanies(getList(companiesRes.data))
        setContacts(getList(contactsRes.data))
      } catch {
        setStudents([])
        setCompanies([])
        setContacts([])
      }
    }

    load()
  }, [])

  const cards = useMemo(
    () => [
      { title: "Students", value: String(students.length) },
      { title: "Companies", value: String(companies.length) },
      { title: "Unlocked Contacts", value: String(contacts.length) },
    ],
    [companies.length, contacts.length, students.length],
  )

  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <StatCard key={card.title} title={card.title} value={card.value} />
        ))}
      </div>
    </section>
  )
}
