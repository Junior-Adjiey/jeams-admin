import { useState } from "react"
import api from "../api/axios"

export default function ImportCV() {
  const [cvFile, setCvFile] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!cvFile) {
      setError("Please select a PDF or DOCX file.")
      return
    }

    setIsLoading(true)
    setMessage("")
    setError("")

    try {
      const formData = new FormData()
      formData.append("cvFile", cvFile)

      const { data } = await api.post("/admin/students/import", formData)
      setMessage(data?.message || "CV imported successfully.")
      setCvFile(null)
    } catch (requestError) {
      const requestMessage = requestError.response?.data?.message || "Unable to import the file."
      setError(requestMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Import CV</h1>

      <form onSubmit={handleSubmit} className="max-w-xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block text-sm font-medium text-slate-700" htmlFor="cvFile">
          CV file (PDF or DOCX)
        </label>
        <input
          id="cvFile"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(event) => setCvFile(event.target.files?.[0] || null)}
          className="mt-2 block w-full text-sm text-slate-700"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isLoading ? "Importing..." : "Import CV"}
        </button>
      </form>

      {message ? <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
    </section>
  )
}
