import React, { useEffect, useRef, useState } from 'react'

const Useref = () => {
    const [value, setValue] = useState(0)
   const count = useRef(0)

    useEffect(()=>{
  count.current = count.current + 1
    })

   // hr example 2
const inputElement = useRef()

function buttonclick() {
    console.log(inputElement.current)
    inputElement.current.style.background = "blue"
}
      return (
    <div>
<button onClick={(e) =>{setValue(prev => prev + 1)}}>+</button>
<h1>{value}</h1>
<button onClick={(e) =>{setValue(prev => prev > 0 ? prev - 1 : 0 )}}>-1</button>
    <h1>Render Count: {count.current}</h1>
{/* <hr /> */}
    <input type="text" ref={inputElement} />
    <button onClick={buttonclick}>click here</button>
    </div>
  )
}

export default Useref