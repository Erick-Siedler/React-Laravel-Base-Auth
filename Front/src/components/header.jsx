import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function getAuthFlag() {
    try {
        return JSON.parse(localStorage.getItem('auth') ?? 'false') === true
    } catch {
        return false
    }
}

export default function Header() {
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    const apiBaseUrl = `http://${window.location.hostname}:8000`
    const isAuthenticated = getAuthFlag()

    const isActive = (path) => location.pathname === path

    async function handleLogout() {
        setIsLoggingOut(true)

        try {
            await fetch(`${apiBaseUrl}/sanctum/csrf-cookie`, {
                method: 'GET',
                credentials: 'include',
            })

            const xsrfToken = decodeURIComponent(
                document.cookie
                    .split('; ')
                    .find((row) => row.startsWith('XSRF-TOKEN='))
                    ?.split('=')[1] || ''
            )

            await fetch(`${apiBaseUrl}/api/logout`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    Accept: 'application/json',
                    ...(xsrfToken ? { 'X-XSRF-TOKEN': xsrfToken } : {}),
                },
            })
        } catch (error) {
            console.error(error)
        } finally {
            localStorage.setItem('auth', JSON.stringify(false))
            setIsLoggingOut(false)
            navigate('/', { replace: true })
        }
    }

    return (
        <header className="site-header">
            <Link className="brand" to={isAuthenticated ? '/home' : '/'}>
                Auth Basica
            </Link>

            <nav className="site-nav" aria-label="Main navigation">
                {isAuthenticated ? (
                    <>
                        <Link className={`nav-link${isActive('/home') ? ' active' : ''}`} to="/home">
                            Home
                        </Link>
                        <button
                            className="logout-btn"
                            type="button"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                        >
                            {isLoggingOut ? 'Saindo...' : 'Logout'}
                        </button>
                    </>
                ) : (
                    <>
                        <Link className={`nav-link${isActive('/') ? ' active' : ''}`} to="/">
                            Login
                        </Link>
                        <Link className={`nav-link${isActive('/register') ? ' active' : ''}`} to="/register">
                            Register
                        </Link>
                    </>
                )}
            </nav>
        </header>
    )
}
