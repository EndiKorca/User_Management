import { Routes, Route, Navigate } from 'react-router-dom'
import UserListPage from './pages/UserListPage'
import UserDetailsPage from './pages/UserDetailsPage'
import AppLayout from './components/Layout/AppLayout'

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<UserListPage />} />
        <Route path="/users/:id" element={<UserDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  )
}
