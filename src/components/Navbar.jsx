import { useLocation, useNavigate } from "react-router-dom"

function getTitle(pathname) {
  if (pathname.startsWith("/students/")) return "Student Details"
  if (pathname.startsWith("/companies/")) return "Company Details"

  const pathTitles = {
    "/dashboard": "Dashboard",
    "/students": "Students",
    "/companies": "Companies",
    "/contacts": "Contacts",
    "/import-cv": "Import CV",
    "/password": "Change Password",
  }

  return pathTitles[pathname] || pathname
}

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    localStorage.removeItem("admin_role")
    navigate("/login", { replace: true })
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <p className="font-semibold text-slate-800">{getTitle(location.pathname)}</p>
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
      >
        Logout
      </button>
    </header>
  )
}
