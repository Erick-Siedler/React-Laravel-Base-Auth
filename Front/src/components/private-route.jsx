import { Navigate, Outlet } from 'react-router-dom'

export default function PrivateRoute() {
  let auth = false

  try {
    auth = JSON.parse(localStorage.getItem('auth') ?? 'false') === true
  } catch {
    auth = false
  }

  return auth ? <Outlet /> : <Navigate to="/" replace />
}
