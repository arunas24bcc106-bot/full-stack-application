import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const [Email, setEmail] = useState("");
    const [Password, setPassword] = useState("");
    const[message,setMessage]= useState("");
    const navigate=useNavigate();
    const api=process.env.REACT_APP_URL
    console.log(api)
const handleSubmit=(e)=>{
 e.preventDefault();
    const data={
      Email,Password
    }
    console.log(data)
    axios.post(`${api}login/`,data)
    .then((response)=>{
      const msg=response.data.message
      if(msg==="Login successfully"){
        navigate('/home',{state:{Email}})
      } else{
      setMessage(response.data.message)
      }
    })
    .catch((error)=>{
      setMessage(error.message)


    })
}
  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      background:"#f2f6ff"
    }}>
        
        <form onSubmit={handleSubmit} style={{
        width:"350px",
        padding:"25px",
        background:"white",
        borderRadius:"12px",
        boxShadow:"0 4px 15px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{textAlign:"center", marginBottom:"20px"}}>LOGIN PAGE</h1>
        <label>Email</label>
        <input 
          type='email'
          placeholder='Enter your Email'
          value={Email}
          onChange={(e)=>setEmail(e.target.value)}
          required
          style={{
            width:"100%",
            padding:"10px",
            margin:"5px 0 10px 0",
            borderRadius:"8px",
            border:"1px solid #ccc"
          }}
        /><br></br>

        <lable>Password</lable>
        <input 
          type='number'
          placeholder='Password'
          value={Password}
          onChange={(e)=>setPassword(e.target.value)}
          required
          style={{
            width:"100%",
            padding:"10px",
            margin:"5px 0 10px 0",
            borderRadius:"8px",
            border:"1px solid #ccc"
          }}
        /><br></br>
        <button 
          style={{
            width:"100%",
            padding:"10px",
            marginTop:"10px",
            background:"#4a90e2",
            color:"white",
            fontSize:"16px",
            border:"none",
            borderRadius:"8px",
            cursor:"pointer"
          }}>
          SUBMIT
        </button>

        {message && <p style={{textAlign:"center", color:"red", marginTop:"15px"}}>{message}</p>}
        </form>
    </div>
  )
}
            

        

export default Login