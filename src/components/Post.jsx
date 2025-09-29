import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from '../api/axios'
function Post() {
    const [posts,setPosts]=useState([])
    useEffect(()=>{
        const token = localStorage.getItem("JWT_TOKEN");
        console.log("Token from localStorage:", token);
        
        if (!token) {
            alert("No token found. Please login first.");
            return;
        }
        
        axios.get("/posts", {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: "Bearer " + token,
            },
          })

            .then((res)=>{
                console.log("Posts response:", res.data);
                setPosts(res.data);
            })
            .catch((err)=>{
                console.error("Posts error:", err);
                console.error("Error details:", err.response?.data);
                alert("Failed to fetch posts. Please login again.");
            });
    },[]);

  return (
    <div>
        <h2> ALL Posts</h2>
        {posts.map((p)=>{
            return (
                <div key ={p.id}>
                    <h3> {p.title}</h3>
                    <p>{p.content}</p>
                    <small>By {p.author.username}</small>
                </div>
            )
        })}
    </div>
  )
}

export default Post