import React from 'react'
import { useLocation } from 'react-router-dom';

const Homepage = () => {
    const location=useLocation();
    const Email=location.state.Email
  return (
    <div>
        <h1>Welcome to the Homepage</h1>
        <h1>{Email}</h1>
    </div>
  )
}

export default Homepage