import { useEffect } from 'react'
import Header from '../components/header.jsx'
import RegisForm from './compPreAuth/regis-form.jsx'
import { useNavigate } from 'react-router-dom'
export default function Register(){

    const auth = localStorage.getItem('auth')
    const navigate = useNavigate()

    useEffect(() => {
        function goHome(){
            if(auth == true){navigate('/home')}
        }

        goHome()
    })

    return (
        <>
            <Header />
            <main className="app-shell">
                <RegisForm />
            </main>
        </>
    )
}
