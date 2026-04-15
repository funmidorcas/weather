import React, { useCallback, useState } from 'react'
import Header from "./Header"


const Usecallback = () => {
const [count, setCount] = useState(0)

 const newfunction = useCallback(()=>{},[])
  return (
    <div>
        <Header newfunction={newfunction} />
<h1>{count}</h1>
<button onClick={()=>setCount(prev => prev + 1)}>click here</button>
    </div>
  )
}

export default Usecallback