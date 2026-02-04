import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../api/axios"

export default function AdminRegister() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [adminSecret, setAdminSecret] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const { data } = await api.post(
        "/auth/admin/register",
        { email, password },
        { headers: { "x-admin-secret": adminSecret } },
      )

      localStorage.setItem("admin_token", data.token)
      localStorage.setItem("admin_role", "ADMIN")
      navigate("/dashboard", { replace: true })
    } catch (requestError) {
      const message = requestError.response?.data?.message || "Admin registration failed."
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold text-slate-900">Create Admin</h1>
        <p className="mt-1 text-sm text-slate-600">This action requires the admin secret.</p>

        <label className="mt-5 block text-sm font-medium text-slate-700" htmlFor="secret">
          Admin secret
        </label>
        <input
          id="secret"
          type="password"
          value={adminSecret}
          onChange={(event) => setAdminSecret(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
          required
        />

        <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
          required
        />

        <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
          required
        />

        {error ? <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isLoading ? "Creating..." : "Create admin"}
        </button>

        <p className="mt-4 text-sm text-slate-600">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
        </p>
      </form>
    </main>
  )
}
