import Header from '../components/header.jsx'
import LoginForm from './compPreAuth/login-form.jsx'

export default function Login(){
    return (
        <>
            <Header />
            <main className="app-shell">
                <LoginForm />
            </main>
        </>
    )
}
