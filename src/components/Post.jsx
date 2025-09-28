import React from 'react'

function Post() {
    const [posts,setPosts]=useState([])
    useEffect(()=>{
        axios.get("/posts").then((res)=>setPosts(res.data))
    },[]);

  return (
    <div>
        <h2> ALL Posts</h2>
        {posts.map((p)=>{
            <div key ={p.id}>
                <h3> {p.title}</h3>
                <p>{p.content}</p>
                <small>By {p.author.username}</small>
                </div>


        })}
    </div>
  )
}

export default Post