import { Navigate, Outlet } from 'react-router-dom'

export default function GuestRoute() {
  let auth = false

  try {
    auth = JSON.parse(localStorage.getItem('auth') ?? 'false') === true
  } catch {
    auth = false
  }

  return auth ? <Navigate to="/home" replace /> : <Outlet />
}
