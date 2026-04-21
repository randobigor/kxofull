import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import EmployeeProfilePage from './pages/EmployeeProfilePage'
import ClientProfilePage from './pages/ClientProfilePage'
import MyProfilePage from './pages/MyProfilePage'
import KhoPage from './pages/KhoPage'
import PlaceholderPage from './pages/PlaceholderPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/employees/1" replace />} />
          <Route path="/schedule" element={<PlaceholderPage title="Расписание" />} />
          <Route path="/reports" element={<PlaceholderPage title="Отчеты" />} />
          <Route path="/clients" element={<PlaceholderPage title="Клиенты" />} />
          <Route path="/clients/:id" element={<ClientProfilePage />} />
          <Route path="/employees" element={<PlaceholderPage title="Сотрудники" />} />
          <Route path="/employees/:id" element={<EmployeeProfilePage />} />
          <Route path="/references" element={<PlaceholderPage title="Справочники" />} />
          <Route path="/kho" element={<KhoPage />} />
          <Route path="/me" element={<MyProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
