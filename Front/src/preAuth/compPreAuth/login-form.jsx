import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [feedback, setFeedback] = useState('')
    const [feedbackType, setFeedbackType] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()
    const apiBaseUrl = `http://${window.location.hostname}:8000`

    async function handleLoginSubmit(e) {
        e.preventDefault()
        setFeedback('')
        setFeedbackType('')
        setIsLoading(true)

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

            if (!xsrfToken) {
                throw new Error('XSRF-TOKEN nao encontrado. Verifique o host usado no frontend e backend.')
            }

            const response = await fetch(`${apiBaseUrl}/api/login`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': xsrfToken,
                    Accept: 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })

            let result = {}

            try {
                result = await response.json()
            } catch {
                result = {}
            }

            const authenticated = response.ok && result.success === true

            localStorage.setItem('auth', JSON.stringify(authenticated))
            setFeedback(result.message || (authenticated ? 'Login realizado com sucesso' : 'Nao foi possivel fazer login'))
            setFeedbackType(authenticated ? 'success' : 'error')

            if (authenticated) {
                navigate('/home')
            }
        } catch (error) {
            console.error(error)
            localStorage.setItem('auth', JSON.stringify(false))
            setFeedback('Erro ao tentar fazer login')
            setFeedbackType('error')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section className="panel auth-panel">
            <p className="eyebrow">Access Portal</p>
            <h1 className="panel-title">Sign In</h1>
            <p className="panel-subtitle">Use sua conta para acessar os dados protegidos.</p>

            {feedback ? (
                <p className={`feedback ${feedbackType === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                    {feedback}
                </p>
            ) : null}

            <form className="auth-form" onSubmit={handleLoginSubmit}>
                <label className="field" htmlFor="login-email">
                    <span>Email</span>
                    <input
                        id="login-email"
                        type="email"
                        placeholder="email@dominio.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />
                </label>

                <label className="field" htmlFor="login-password">
                    <span>Password</span>
                    <input
                        id="login-password"
                        type="password"
                        placeholder="Sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </label>

                <button type="submit" className="btn-primary" disabled={isLoading}>
                    {isLoading ? 'Entrando...' : 'Sign In'}
                </button>
            </form>
        </section>
    )
}
