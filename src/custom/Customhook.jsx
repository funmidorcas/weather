import React, { useEffect, useState } from 'react'
import useLocal from './useLocal'

const Customhook = () => {
    // const[name, setName] = useState(
    //     localStorage.getItem("username") ?
    //     localStorage.getItem("username") : ""
    // )

    // useEffect(()=>{
    //     localStorage.setItem("username", name)
    // },[name])


    const [name, setName] = useLocal("username", "")
    const [age, setAge] = useLocal("userage", "")


  return (
    <div>
        <input type="text" placeholder='enter ypur name' value={name}
        onChange={(e) => setName(e.target.value)} />
        <h2>Hello, {name}!</h2>
        <input type="text" placeholder='enter ypur age' value={age}
        onChange={(e) => setAge(e.target.value)} />
        <h2>{name} is {age} old!</h2>
    </div>
  )
}

export default Customhook