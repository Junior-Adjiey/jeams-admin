import { useEffect, useMemo, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../api/axios"

function displayValue(value) {
  if (value === null || value === undefined || value === "") return "-"
  if (typeof value === "boolean") return value ? "Yes" : "No"
  return String(value)
}

function formatDate(value) {
  if (!value) return "-"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleString()
}

function toBoolean(value) {
  if (typeof value === "boolean") return value
  return value === "true"
}

function createInitialForm(student) {
  return {
    firstName: student?.firstName || "",
    lastName: student?.lastName || "",
    school: student?.school || "",
    educationLevel: student?.educationLevel || "",
    sector: student?.sector || "",
    job: student?.job || "",
    city: student?.city || "",
    postalCode: student?.postalCode || "",
    drivingLicense: student?.drivingLicense || "",
    hasVehicle: String(student?.hasVehicle ?? false),
    nightWork: String(student?.nightWork ?? false),
    email: student?.email || "",
    phone: student?.phone || "",
    experienceYears: String(student?.experienceYears ?? 0),
    contractType: student?.contractType || "",
    availability: student?.availability || "",
    status: student?.status || "",
    consent: String(student?.consent ?? true),
    isActive: String(student?.isActive ?? true),
    skillsText: Array.isArray(student?.skills)
      ? student.skills
          .map((skill) => (typeof skill === "string" ? skill : skill?.name || ""))
          .filter(Boolean)
          .join(", ")
      : "",
  }
}

export default function StudentDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [message, setMessage] = useState("")
  const [formData, setFormData] = useState(createInitialForm(null))

  const loadStudent = async () => {
    setIsLoading(true)
    setError("")

    try {
      const { data } = await api.get(`/admin/students/${id}`)
      const resolvedStudent = data?.data || data
      setStudent(resolvedStudent)
      setFormData(createInitialForm(resolvedStudent))
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to load student details."
      setError(requestMessage)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadStudent()
  }, [id])

  const identityFields = useMemo(
    () => [
      ["ID", student?.id],
      ["First name", student?.firstName],
      ["Last name", student?.lastName],
      ["School", student?.school],
      ["Education", student?.educationLevel],
      ["Sector", student?.sector],
      ["Target job", student?.job],
    ],
    [student],
  )

  const contactFields = useMemo(
    () => [
      ["Email", student?.email],
      ["Phone", student?.phone],
      ["City", student?.city],
      ["Postal code", student?.postalCode],
      ["Driving license", student?.drivingLicense],
      ["Has vehicle", student?.hasVehicle],
      ["Night work", student?.nightWork],
    ],
    [student],
  )

  const profileFields = useMemo(
    () => [
      ["Experience years", student?.experienceYears],
      ["Contract type", student?.contractType],
      ["Availability", student?.availability],
      ["Status", student?.status],
      ["Consent", student?.consent],
      ["Active", student?.isActive],
      ["Created at", formatDate(student?.createdAt)],
    ],
    [student],
  )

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
      hasVehicle: toBoolean(formData.hasVehicle),
      nightWork: toBoolean(formData.nightWork),
      consent: toBoolean(formData.consent),
      isActive: toBoolean(formData.isActive),
      experienceYears: Number(formData.experienceYears || 0),
      skills: formData.skillsText
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    }

    delete payload.skillsText

    try {
      const { data } = await api.patch(`/admin/students/${id}`, payload)
      const updatedStudent = data?.data || data
      setStudent((current) => ({ ...current, ...updatedStudent, ...payload }))
      setIsEditing(false)
      setMessage("Student updated successfully.")
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to update student."
      setError(requestMessage)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeactivate = async () => {
    const confirmed = window.confirm("Deactivate this student? This action can affect visibility.")
    if (!confirmed) return

    setIsDeleting(true)
    setError("")
    setMessage("")

    try {
      try {
        await api.patch(`/admin/students/${id}/deactivate`)
      } catch {
        await api.delete(`/admin/students/${id}`)
      }

      setMessage("Student deactivated successfully.")
      navigate("/students", { replace: true })
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to deactivate student."
      setError(requestMessage)
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading) return <p className="text-slate-500">Loading student details...</p>
  if (error && !student) return <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
  if (!student) return <p className="text-slate-500">No student found.</p>

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">
          {student.firstName || student.lastName
            ? `${student.firstName || ""} ${student.lastName || ""}`.trim()
            : `Student #${id}`}
        </h1>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setIsEditing((current) => !current)
              setFormData(createInitialForm(student))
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
        <form onSubmit={handleSave} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Edit student</h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First name" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last name" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="school" value={formData.school} onChange={handleChange} placeholder="School" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="educationLevel" value={formData.educationLevel} onChange={handleChange} placeholder="Education level" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="sector" value={formData.sector} onChange={handleChange} placeholder="Sector" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="job" value={formData.job} onChange={handleChange} placeholder="Target job" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="Postal code" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="drivingLicense" value={formData.drivingLicense} onChange={handleChange} placeholder="Driving license" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="experienceYears" value={formData.experienceYears} onChange={handleChange} placeholder="Experience years" type="number" min="0" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="contractType" value={formData.contractType} onChange={handleChange} placeholder="Contract type" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="availability" value={formData.availability} onChange={handleChange} placeholder="Availability" className="rounded-lg border border-slate-300 px-3 py-2" />
            <input name="status" value={formData.status} onChange={handleChange} placeholder="Status" className="rounded-lg border border-slate-300 px-3 py-2" />
            <select name="hasVehicle" value={formData.hasVehicle} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2">
              <option value="true">Has vehicle: Yes</option>
              <option value="false">Has vehicle: No</option>
            </select>
            <select name="nightWork" value={formData.nightWork} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2">
              <option value="true">Night work: Yes</option>
              <option value="false">Night work: No</option>
            </select>
            <select name="consent" value={formData.consent} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2">
              <option value="true">Consent: Yes</option>
              <option value="false">Consent: No</option>
            </select>
            <select name="isActive" value={formData.isActive} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2">
              <option value="true">Active: Yes</option>
              <option value="false">Active: No</option>
            </select>
          </div>

          <textarea
            name="skillsText"
            value={formData.skillsText}
            onChange={handleChange}
            placeholder="Skills separated by commas"
            className="mt-3 min-h-24 w-full rounded-lg border border-slate-300 px-3 py-2"
          />

          <button
            type="submit"
            disabled={isSaving}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {isSaving ? "Saving..." : "Save changes"}
          </button>
        </form>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Identity</h2>
          <div className="space-y-2 text-sm text-slate-700">
            {identityFields.map(([label, value]) => (
              <p key={label}>
                <span className="font-medium text-slate-900">{label}:</span> {displayValue(value)}
              </p>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Contact</h2>
          <div className="space-y-2 text-sm text-slate-700">
            {contactFields.map(([label, value]) => (
              <p key={label}>
                <span className="font-medium text-slate-900">{label}:</span> {displayValue(value)}
              </p>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Profile</h2>
          <div className="space-y-2 text-sm text-slate-700">
            {profileFields.map(([label, value]) => (
              <p key={label}>
                <span className="font-medium text-slate-900">{label}:</span> {displayValue(value)}
              </p>
            ))}
          </div>
        </article>
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Skills</h2>
        {Array.isArray(student.skills) && student.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {student.skills.map((skill, index) => (
              <span key={`${skill}-${index}`} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                {typeof skill === "string" ? skill : skill?.name || JSON.stringify(skill)}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">No skills listed.</p>
        )}
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">cvStandard</h2>
        <pre className="overflow-x-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
          {JSON.stringify(student.cvStandard || {}, null, 2)}
        </pre>
      </article>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Contact logs</h2>
          {Array.isArray(student.contactLogs) && student.contactLogs.length > 0 ? (
            <ul className="space-y-2 text-sm text-slate-700">
              {student.contactLogs.map((log, index) => (
                <li key={log.id || index} className="rounded-lg bg-slate-50 p-2">
                  {JSON.stringify(log)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">No contact logs.</p>
          )}
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Followed by companies</h2>
          {Array.isArray(student.followedBy) && student.followedBy.length > 0 ? (
            <ul className="space-y-2 text-sm text-slate-700">
              {student.followedBy.map((item, index) => (
                <li key={item.id || index} className="rounded-lg bg-slate-50 p-2">
                  {JSON.stringify(item)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">No followers yet.</p>
          )}
        </article>
      </div>
    </section>
  )
}
