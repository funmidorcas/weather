import React, { useEffect, useState} from 'react'

const Useeffect = () => {
const [count, setCount] = useState(0)
    useEffect(()=>{
setTimeout(()=>{
setCount(count => count + 1)
},10000)
    },[count])
  return (
    <div>
<h1>I have render {count} times</h1>

    </div>
  )
}

export default Useeffect