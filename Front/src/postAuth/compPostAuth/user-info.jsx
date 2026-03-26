import { useEffect, useState } from 'react'

export default function UserInfo() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const apiBaseUrl = `http://${window.location.hostname}:8000`

    useEffect(() => {
        let isMounted = true

        async function getUserInfo() {
            try {
                const response = await fetch(`${apiBaseUrl}/api/me`, {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        Accept: 'application/json',
                    },
                })

                let result = {}

                try {
                    result = await response.json()
                } catch {
                    result = {}
                }

                if (!isMounted) {
                    return
                }

                if (!response.ok || !result.success || !result.user) {
                    if (response.status === 401) {
                        localStorage.setItem('auth', JSON.stringify(false))
                    }

                    setError(result.message || 'Erro ao buscar usuario')
                    return
                }

                setUser(result.user)
            } catch (requestError) {
                console.error(requestError)

                if (isMounted) {
                    setError('Erro de conexao')
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        getUserInfo()

        return () => {
            isMounted = false
        }
    }, [apiBaseUrl])

    if (loading) {
        return (
            <section className="panel info-panel">
                <p className="status-text">Carregando usuario...</p>
            </section>
        )
    }

    if (error) {
        return (
            <section className="panel info-panel">
                <p className="feedback feedback-error">{error}</p>
            </section>
        )
    }

    return (
        <section className="panel info-panel">
            <p className="eyebrow">Authenticated area</p>
            <h1 className="panel-title">Perfil do usuario</h1>
            <p className="panel-subtitle">Dados carregados pelo endpoint /api/me.</p>

            <div className="card">
                <div className="line-card">
                    <span>Name</span>
                    <p>{user?.name}</p>
                </div>
                <div className="line-card">
                    <span>Email</span>
                    <p>{user?.email}</p>
                </div>
            </div>
        </section>
    )
}
