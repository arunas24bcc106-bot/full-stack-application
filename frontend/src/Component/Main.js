import React from 'react'
import {BrowserRouter,Link, Route, Routes} from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Homepage from './Homepage'
const Main = () => {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f5f6fa",
      fontFamily: "Arial"
    }}>
        <BrowserRouter>
        {/* TOP LEFT BUTTONS */}
        <div style={{
          display: "flex",
          justifyContent: "flex-start",
          gap: "10px",
          padding: "15px 20px",
          background: "#ffffff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}>
          <Link
            to="/"
            style={{
              padding: "6px 14px",
              background: "#dfe4ea",
              borderRadius: "6px",
              textDecoration: "none",
              color: "#2f3542",
              fontSize: "14px",
              fontWeight: "bold"
            }}
          >
            Register
          </Link>

          <Link
            to="/log"
            style={{
              padding: "6px 14px",
              background: "#ffffffff",
              borderRadius: "6px",
              textDecoration: "none",
              color: "white",
              fontSize: "14px",
              fontWeight: "bold"
            }}
          >
            Login
          </Link>
        </div>

        {/* CENTER PAGE CARD */}
        <div style={{
          width: "420px",
          background: "white",
          margin: "60px auto",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
        }}>
          <Routes>
            <Route path='/' element={<Register />} />
            <Route path='/log' element={<Login />} />
            <Route path='/home' element={<Homepage/>}/>
          </Routes>
        </div>

      </BrowserRouter>
    
        
        
    </div>
  )
}

export default Main