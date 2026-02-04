import { Link, useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import api from "../api/axios"

function formatDate(value) {
  if (!value) return "-"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleString()
}

function initialCompanyForm(company) {
  return {
    name: company?.name || "",
    email: company?.email || "",
    companyEmail: company?.companyEmail || "",
    sector: company?.sector || "",
    size: company?.size || "",
    address: company?.address || "",
    contactName: company?.contactName || "",
    contactRole: company?.contactRole || "",
    contactPhone: company?.contactPhone || "",
    contactEmail: company?.contactEmail || "",
    isActive: String(company?.isActive ?? true),
  }
}

export default function CompanyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [company, setCompany] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [formData, setFormData] = useState(initialCompanyForm(null))

  const loadCompany = async () => {
    setIsLoading(true)
    setError("")

    try {
      const { data } = await api.get(`/admin/companies/${id}`)
      const resolvedCompany = data?.data || data
      setCompany(resolvedCompany)
      setFormData(initialCompanyForm(resolvedCompany))
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to load company details."
      setError(requestMessage)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCompany()
  }, [id])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setIsSaving(true)
    setError("")
    setMessage("")

    const payload = {
      ...formData,
      isActive: formData.isActive === "true",
    }

    try {
      const { data } = await api.patch(`/admin/companies/${id}`, payload)
      const updatedCompany = data?.data || data
      setCompany((current) => ({ ...current, ...updatedCompany, ...payload }))
      setMessage("Company updated successfully.")
      setIsEditing(false)
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to update company."
      setError(requestMessage)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeactivate = async () => {
    const confirmed = window.confirm("Deactivate this company? This can disable access for recruiters.")
    if (!confirmed) return

    setIsDeleting(true)
    setError("")
    setMessage("")

    try {
      try {
        await api.patch(`/admin/companies/${id}/deactivate`)
      } catch {
        await api.delete(`/admin/companies/${id}`)
      }

      setMessage("Company deactivated successfully.")
      navigate("/companies", { replace: true })
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to deactivate company."
      setError(requestMessage)
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading) return <p className="text-slate-500">Loading company details...</p>
  if (error && !company) return <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
  if (!company) return <p className="text-slate-500">No company found.</p>

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">{company.name || `Company #${id}`}</h1>
        <div className="flex gap-2">
          <Link to="/companies" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            Back
          </Link>
          <button
            type="button"
            onClick={() => {
              setIsEditing((current) => !current)
              setFormData(initialCompanyForm(company))
              setMessage("")
              setError("")
            }}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {isEditing ? "Cancel" : "Edit"}
          </button>
          <button
            type="button"
            onClick={handleDeactivate}
            disabled={isDeleting}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            {isDeleting ? "Processing..." : "Deactivate"}
          </button>
        </div>
      </div>

      {message ? <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      {isEditing ? (
        <form onSubmit={handleSave} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Edit company</h2>

          <div className="grid gap-3 md:grid-cols-2">
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="companyEmail" value={formData.companyEmail} onChange={handleChange} placeholder="Company email" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="sector" value={formData.sector} onChange={handleChange} placeholder="Sector" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="size" value={formData.size} onChange={handleChange} placeholder="Size" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="contactName" value={formData.contactName} onChange={handleChange} placeholder="Contact name" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="contactRole" value={formData.contactRole} onChange={handleChange} placeholder="Contact role" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="contactPhone" value={formData.contactPhone} onChange={handleChange} placeholder="Contact phone" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="contactEmail" value={formData.contactEmail} onChange={handleChange} placeholder="Contact email" className="rounded-lg border border-slate-300 px-3 py-2" />
            <select name="isActive" value={formData.isActive} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2">
              <option value="true">Active: Yes</option>
              <option value="false">Active: No</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {isSaving ? "Saving..." : "Save changes"}
          </button>
        </form>
      ) : null}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-slate-700">Email: {company.email || company.companyEmail || "-"}</p>
        <p className="text-slate-700">Company email: {company.companyEmail || "-"}</p>
        <p className="text-slate-700">Sector: {company.sector || "-"}</p>
        <p className="text-slate-700">Size: {company.size || "-"}</p>
        <p className="text-slate-700">Address: {company.address || "-"}</p>
        <p className="text-slate-700">Contact name: {company.contactName || "-"}</p>
        <p className="text-slate-700">Contact role: {company.contactRole || "-"}</p>
        <p className="text-slate-700">Contact phone: {company.contactPhone || "-"}</p>
        <p className="text-slate-700">Contact email: {company.contactEmail || "-"}</p>
        <p className="text-slate-700">Active: {company.isActive === false ? "No" : "Yes"}</p>
        <p className="text-slate-700">Created: {formatDate(company.createdAt)}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Relations</h2>
        <p className="mt-2 text-slate-700">Contact requests: {company.contactRequests?.length || 0}</p>
        <p className="text-slate-700">Followed students: {company.followedStudents?.length || 0}</p>
      </div>
    </section>
  )
}
