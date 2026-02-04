import { Navigate, Route, Routes } from "react-router-dom"
import RequireAdmin from "./auth/RequireAdmin"
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import AdminRegister from "./pages/AdminRegister"
import Dashboard from "./pages/Dashboard"
import Students from "./pages/Students"
import StudentDetails from "./pages/StudentDetails"
import Companies from "./pages/Companies"
import CompanyDetails from "./pages/CompanyDetails"
import Contacts from "./pages/Contacts"
import ImportCV from "./pages/ImportCV"
import AdminPassword from "./pages/AdminPassword"

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/companies/:id" element={<CompanyDetails />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/import-cv" element={<ImportCV />} />
            <Route path="/password" element={<AdminPassword />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin/register" element={<AdminRegister />} />
      <Route element={<RequireAdmin />}>
        <Route path="*" element={<AdminLayout />} />
      </Route>
    </Routes>
  )
}
