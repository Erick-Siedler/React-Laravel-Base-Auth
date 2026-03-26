import Header from '../components/header.jsx'
import UserInfo from './compPostAuth/user-info.jsx'

export default function Home(){
    return (
        <>
            <Header />
            <main className="app-shell">
                <UserInfo />
            </main>
        </>
    )
}
