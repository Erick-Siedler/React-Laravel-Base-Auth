import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RegisForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmed, setConfirmed] = useState('')
    const [feedback, setFeedback] = useState('')
    const [feedbackType, setFeedbackType] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()
    const apiBaseUrl = `http://${window.location.hostname}:8000`

    async function handleRegisSubmit(e) {
        e.preventDefault()
        setFeedback('')
        setFeedbackType('')

        if (password !== confirmed) {
            setFeedback('As senhas nao coincidem')
            setFeedbackType('error')
            return
        }

        setIsLoading(true)

        const data = {
            name,
            email,
            password,
            password_confirmation: confirmed,
        }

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

            const response = await fetch(`${apiBaseUrl}/api/register`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': xsrfToken,
                    Accept: 'application/json',
                },
                body: JSON.stringify(data),
            })

            let result = {}

            try {
                result = await response.json()
            } catch {
                result = {}
            }

            const success = response.ok && result.success === true

            setFeedback(result.message || (success ? 'Cadastro concluido com sucesso' : 'Erro ao realizar cadastro'))
            setFeedbackType(success ? 'success' : 'error')

            if (success) {
                navigate('/')
            }
        } catch (error) {
            console.error(error)
            setFeedback('Erro ao tentar fazer cadastro')
            setFeedbackType('error')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section className="panel auth-panel">
            <p className="eyebrow">New Account</p>
            <h1 className="panel-title">Register</h1>
            <p className="panel-subtitle">Crie seu usuario para acessar a area autenticada.</p>

            {feedback ? (
                <p className={`feedback ${feedbackType === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                    {feedback}
                </p>
            ) : null}

            <form className="auth-form" onSubmit={handleRegisSubmit}>
                <label className="field" htmlFor="register-name">
                    <span>Name</span>
                    <input
                        id="register-name"
                        type="text"
                        placeholder="Seu nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        required
                    />
                </label>

                <label className="field" htmlFor="register-email">
                    <span>Email</span>
                    <input
                        id="register-email"
                        type="email"
                        placeholder="email@dominio.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />
                </label>

                <label className="field" htmlFor="register-password">
                    <span>Password</span>
                    <input
                        id="register-password"
                        type="password"
                        placeholder="Crie uma senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </label>

                <label className="field" htmlFor="register-confirm">
                    <span>Confirm password</span>
                    <input
                        id="register-confirm"
                        type="password"
                        placeholder="Repita a senha"
                        value={confirmed}
                        onChange={(e) => setConfirmed(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </label>

                <button type="submit" className="btn-primary" disabled={isLoading}>
                    {isLoading ? 'Criando...' : 'Sign Up'}
                </button>
            </form>
        </section>
    )
}
