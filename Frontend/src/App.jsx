import React from 'react'
import LoginPage from './pages/LoginPage'
import UserDashBoard from './pages/UserDashBoard'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
const App = () => {
  return (
   <Router>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/UserDashBoard" element={<UserDashBoard />} />
    </Routes>
   </Router>
  )
}

export default App