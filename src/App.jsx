import React from 'react'
import Navbar from './Components/Navbar'
import { useLocation } from 'react-router'
import Home from './Pages/Home'
import { Routes,Route } from 'react-router'


function App() {
  const isDashboard = useLocation().pathname.includes("dashboard")
  return (
   <>
   
  { !isDashboard && <Navbar />}
<Routes>
  <Route path='/' element={<Home />} />


</Routes>
   </>

  )
}

export default App