import React, { useState } from 'react'
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
function Login() {
    const [username ,setUsername]=useState(" ");
    const [password  , setPassword]=useState(" ");
    const navigate =useNavigate();

    const  handleSubmit =async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("/login",{username ,password});
            localStorage.setItem("token",res.data.token)
            navigate('/posts')

        }catch(err){
            alert("login failed");
        }
    }
  return (
    <form onSubmit={handleSubmit}>
        <h2>
            Login
        </h2>
        <input value ={username} onChange={(e)=>setUsername(e.target.value)} placeholder='Enter username'/>
        <input value ={password} onChange ={(e)=>setPassword(e.target.value)} placeholder="Enter password"/> 
        <button type="submit"> Login</button>

    </form>
  )
}

export default Login