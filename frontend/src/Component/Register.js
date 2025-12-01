import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
const Register = () => {
    const [Fname, setFname] = useState("");
    const [Lname, setLname] = useState("");
    const [Phone, setPhone] = useState("");
    const [Email, setEmail] = useState("");
    const [Password, setPassword] = useState("");
    const[message,setMessage]= useState("");
    const api=process.env.REACT_APP_URL
    console.log(api)
    const navigate=useNavigate();
const handleSubmit=(e)=>{
 e.preventDefault();
    const data={
      Fname,Lname,Phone,Email,Password
    }
    console.log(data)
    axios.post(`${api}register/`,data)
    .then((response)=>{
      setMessage(response.data.message)
    })
    .catch((error)=>{
      setMessage(error.message)


    })
    
}
const handleLogin=()=>{
  navigate('/log')
}
    
  return (
    <div style={{ maxWidth:"400px",margin:"40px auto",padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "10px",
      backgroundColor: "#f6f6f5ff",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)"}}>
      <h1>
        <center style={{ color: "#0a3674ff", fontFamily: "Arial" }}>
          This is a Register Page
        </center>
      </h1>


        
        <form style={{fontFamily:"Arial",fontSize:"16px"}} onSubmit={handleSubmit}>
        <label style={{ fontWeight: "bold" }}>First name :</label>
        <input type='text' placeholder='Enter your first name'value={Fname} onChange={(e)=>setFname(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "5px 0 15px 0",
            borderRadius: "5px",
            border: "1px solid #0b0b77ff"
          }} required/><br />

        <label style={{ fontWeight: "bold" }}>Last name :</label>
        <input type='text' placeholder='Enter your last name'value={Lname} onChange={(e)=>setLname(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "5px 0 15px 0",
            borderRadius: "5px",
            border: "1px solid #21116fff"
          }} required/><br />

        <label style={{ fontWeight: "bold" }}>Phone :</label>
        <input type='number' placeholder='Enter your Phone number'value={Phone} onChange={(e)=>setPhone(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "5px 0 15px 0",
            borderRadius: "5px",
            border: "1px solid #29199fff"
          }} required/><br />

        <label style={{ fontWeight: "bold" }}>Email :</label>
        <input type='email' placeholder='Enter your Email'value={Email} onChange={(e)=>setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "5px 0 15px 0",
            borderRadius: "5px",
            border: "1px solid #aaa"
          }}required /><br />

        <label style={{ fontWeight: "bold" }}>Password :</label>
        <input type='text' placeholder='Enter your Password'value={Password} onChange={(e)=>setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "5px 0 15px 0",
            borderRadius: "5px",
            border: "1px solid #c71414ff"
          }} required/><br />

        

        
        <button style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "16px"
        }}>
          Submit 
        </button>
        {message &&<p>{message}</p>}
      </form>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Register
