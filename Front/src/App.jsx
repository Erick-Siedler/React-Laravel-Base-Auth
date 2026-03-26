import { Routes, Route } from 'react-router-dom'
import Home from './postAuth/home'
import Login from './preAuth/login'
import Register from './preAuth/register'
import PrivateRoute from './components/private-route.jsx'
import GuestRoute from './components/guest-route.jsx'
import NotFound from './components/not-found.jsx'

export default function App() {
  
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/" element={<Login />}/>
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
