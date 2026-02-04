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

export default function Companies() {
  const [companies, setCompanies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadCompanies = async () => {
      setIsLoading(true)
      setError("")

      try {
        const { data } = await api.get("/admin/companies")
        setCompanies(getList(data))
      } catch (requestError) {
        const message = requestError.response?.data?.message || "Unable to load companies."
        setError(message)
      } finally {
        setIsLoading(false)
      }
    }

    loadCompanies()
  }, [])

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Companies</h1>
      {isLoading ? <p className="text-slate-500">Loading companies...</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      {!isLoading && !error ? (
        <ul className="space-y-2">
          {companies.map((company) => (
            <li key={company.id} className="rounded-lg border border-slate-200 bg-white p-3">
              <Link className="font-semibold text-blue-600 hover:underline" to={`/companies/${company.id}`}>
                {company.name || `Company #${company.id}`}
              </Link>
              <p className="mt-1 text-sm text-slate-600">{company.email || company.companyEmail || "-"}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
