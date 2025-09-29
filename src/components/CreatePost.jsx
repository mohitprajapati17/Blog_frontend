import React from 'react'
import axios from '../api/axios'

import { useState } from 'react';
function CreatePost() {
    const [title , SetTitle] =useState(" ");
    const [content , SetContent]=useState(" ");

    const handlefunction=async(e)=>{
        e.preventDefault();
        try{
            await axios.post("/post",{
                title ,
                content,
                author :{username :"mohit"},
            });
            alert("Post created");
        }
        catch(e){
            alert("post not created ")

        }

    }
  return (
    <form onSubmit ={handlefunction}>

        <h2> create Post</h2>
        <input value ={title} onChange ={(e)=>SetTitle(e.target.value)} placeholder='title'/>
        <input value ={content} onChange={(e)=> SetContent(e.target.value)} placeholder="content"/>
        <button type="submit">Publish</button>
    </form>
    
  )
}

export default CreatePost