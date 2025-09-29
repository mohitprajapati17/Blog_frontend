import React, { useState } from 'react'
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
function Login() {
    const [username ,setUsername]=useState("");
    const [password  , setPassword]=useState("");
    const navigate =useNavigate();

    const  handleSubmit =async(e)=>{
        e.preventDefault();
        try{
            console.log(username, password)
            const {data:res}=await axios.post("/login",{username ,password});


            console.log("Login Response:", res);
            console.log("Response type:", typeof res);
            console.log("Response starts with 'ey':", res.startsWith("ey"));
            console.log("Response length:", res.length);
            console.log("Response contains periods:", (res.match(/\./g) || []).length);



            // Validate if response is a valid JWT token (starts with 'ey' and is a string)
            if (typeof res === "string" && res.startsWith("ey")) {
                console.log("Setting token:", res);
                // Update global token state
                
                // Store token in localStorage for persistence
                localStorage.setItem("JWT_TOKEN", res);
                console.log("Token stored in localStorage");
    
                // Show success message and navigate to dashboard
                // toast.success("Login Successful!");
                // Reset form to clear input fields
                
                // Navigate to dashboard page
                navigate("/posts");
            } else {
                // Response is not a valid token, show error
                console.log("No")
                // toast.error("Wrong credentials!");

            }
           

        }catch(err){
            alert("login failed");
            console.error("Login error:", err);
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