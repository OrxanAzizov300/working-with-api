import React, { useState } from 'react'

const PostButton = () => {
    const [posts,setPosts]=useState([])

    const [title,setTitle]=useState('')
    const [body,setBody]=useState('')

    const [editingPostId, setEditingPostId]=useState(null)

    const [editTitle, setEditTitle]=useState("")
    const [editBody, setEditBody] = useState("");

    const handleAddButton=()=>{
        const newPost={
            body,
            title,
            userId: 1,
            id: Date.now()
        }

        fetch("https://jsonplaceholder.typicode.com/posts",{
            method: 'POST',
            headers: {
                'Content-type': "application/json"
            },
            body:JSON.stringify(newPost)
        })


        

            .then((res)=>res.json())
            .then((data)=>{
                data.id=newPost.id;
                setPosts((prevPosts)=>[...prevPosts,data])
            })

            setBody("")
            setTitle("")
        
    }

    const handleDelete=(id)=>{
        setPosts((prevPosts)=>prevPosts.filter(post=>post.id !== id))

        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,{
            method: 'DELETE'
        })
            .then(()=>{
                console.log(`Post with id ${id} delete from the server`);
                
            })
    }


    const saveEdit=(id)=>{
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,{
            method:"PATCH",
            headers: {
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                title: editTitle,
                body: editBody,
            }),
        })

            .then((res)=>res.json())
            .then((updatedPost)=>{
                setPosts((prevPosts)=>
                    
                    prevPosts.map((post)=>
                    post.id === id
                        ?{...post, title: editTitle, body: editBody}: post
                )
            
            
                )
                setEditingPostId(null)
            })
    }

    const startEditing=(post)=>{
        setEditingPostId(post.id)
        setEditBody(post.body)
        setEditTitle(post.title)
    }




  return (
    <>
        <input type="text" value={title} placeholder='Enter a title' onChange={(e)=>setTitle(e.target.value)}/>

        <textarea value={body} placeholder='Enter the paragraph' onChange={(e)=>setBody(e.target.value)}/>
        
        <button onClick={handleAddButton}> Add a post</button>
        {posts.map((post)=>(
            <div key={post.id}>
                {editingPostId === post.id ?(
                    <>
                        <input type="text" value={editTitle} onChange={(e)=>setEditTitle(e.target.value)} />

                        <textarea value={editBody} onChange={(e)=>setEditBody(e.target.value)}/>
                        <button onClick={()=>saveEdit(post.id)}>Save Edit</button>
                        <button onClick={()=>setEditingPostId(null)}>Cancel</button>
                    </>
                ):(
                    <>
                            <h3>Post created!</h3>
                            <p>post title: {post.title}</p>
                            <p>post body: {post.body}</p>
                            <p>user ID: {post.userId}</p>
                            <button onClick={() => handleDelete(post.id)}> delete Post ❌</button>
                            <button onClick={() => startEditing(post)}>Edit</button>
                    </>
                )}
                
            </div>
        ))}
    </>
  )
}

export default PostButton