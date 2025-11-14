import React, { useEffect, useState } from 'react'

const Users = () => {
    const [users,setUsers]=useState([])

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res)=>res.json())
            .then((data)=>{
                setUsers(data)
            })
            .catch((err)=>{
                console.error('Failed to fetch the users',err);
                
            })
    },[])



  return (
    <div>
        <h1>User list</h1>
        <ul>
            {users.map((user)=>(
                <li key={user.id}>
                    {user.name} - {user.email}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Users