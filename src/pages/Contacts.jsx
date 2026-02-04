import { useEffect, useState } from "react"
import api from "../api/axios"

function getList(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

export default function Contacts() {
  const [contacts, setContacts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadContacts = async () => {
      setIsLoading(true)
      setError("")

      try {
        const { data } = await api.get("/admin/contacts")
        setContacts(getList(data))
      } catch (requestError) {
        const message = requestError.response?.data?.message || "Unable to load contacts history."
        setError(message)
      } finally {
        setIsLoading(false)
      }
    }

    loadContacts()
  }, [])

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Contacts</h1>
      {isLoading ? <p className="text-slate-500">Loading contacts history...</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      {!isLoading && !error ? (
        <ul className="space-y-2">
          {contacts.map((contact, index) => (
            <li key={contact.id || index} className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
              <p className="font-semibold text-slate-900">
                Student #{contact.studentId || "-"} unlocked by company #{contact.companyId || "-"}
              </p>
              <p className="text-slate-600">Date: {contact.createdAt || contact.date || "-"}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
