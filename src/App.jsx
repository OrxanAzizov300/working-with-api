
import { useEffect, useState } from "react";
import Users from "./components/users/Users"
import PostButton from "./components/users/PostButton";
import axios from "axios";



function App() {
  useEffect(()=>{
    axios.get("http://localhost:3000/")
      .then(response => console.log(response.data))
  })

 

  return (
    <>
      <h1>My first app</h1>
      <Users/>
      <PostButton/>

    </>
  )

}

export default App
