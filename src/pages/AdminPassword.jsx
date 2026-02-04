import { useState } from "react"
import api from "../api/axios"

export default function AdminPassword() {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setMessage("")
    setIsLoading(true)

    try {
      const { data } = await api.post("/admin/password", {
        currentPassword,
        newPassword,
      })

      setMessage(data?.message || "Password updated")
      setCurrentPassword("")
      setNewPassword("")
    } catch (requestError) {
      const responseMessage = requestError.response?.data?.message || "Unable to update password."
      setError(responseMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Change Password</h1>

      <form onSubmit={handleSubmit} className="max-w-xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block text-sm font-medium text-slate-700" htmlFor="currentPassword">
          Current password
        </label>
        <input
          id="currentPassword"
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
          required
        />

        <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="newPassword">
          New password
        </label>
        <input
          id="newPassword"
          type="password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
          required
          minLength={8}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isLoading ? "Updating..." : "Update password"}
        </button>
      </form>

      {message ? <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
    </section>
  )
}
