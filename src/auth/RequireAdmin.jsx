import { Navigate, Outlet } from "react-router-dom"

export default function RequireAdmin() {
  const token = localStorage.getItem("admin_token")
  const role = localStorage.getItem("admin_role")

  if (!token || role !== "ADMIN") {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
