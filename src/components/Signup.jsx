import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from '../api/axios'


function Signup() {
    const [formData, setFormData]=useState(
        {
            username:"",
            email:"",
            password:""
        }
    )

    const navigate=useNavigate();

    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        })
    }

    const handleSubmit =async(e)=>{
        e.preventDefault();
        console.log("Form data being sent:", formData);
        try{
            const response = await axios.post("/signup",formData);
            console.log("Signup response:", response.data);
            alert("signup successful");
            navigate("/login");
        }
        catch(err){
            console.error("Signup error:", err);
            console.error("Error response:", err.response?.data);
            console.error("Error status:", err.response?.status);
            alert("signup failed: " + (err.response?.data?.message || err.message));
        }
    }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <form 
            onSubmit={handleSubmit}
             className="bg-white shadow-md rounded-lg p-6 w-80"
            >
                <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

                <input
                type="text"
                name="username"
                placeholder='Username'
                value={formData.username}
                onChange={handleChange}
               className="w-full border p-2 rounded mb-3"
               required
                />

                <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-2 rounded mb-3"
                required
                />

                <input
                 type="password"
                 name="password"
                 placeholder="Password"
                 value={formData.password}
                 onChange={handleChange}
                 className="w-full border p-2 rounded mb-3"
                 required
                />


                <button
                type="submit"
                className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                Sign Up
                </button>

        </form>

    </div>
  )
}

export default Signup