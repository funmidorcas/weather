import React, { useState, useMemo } from 'react'

const Usememo = () => {
    const [number, setNumber] = useState(0)
    const [counter, setCounter] = useState(0)

function cubeNumber(num){
console.log("calculated!")
return Math.pow(num, 3)
}
//useMemo(()=>{},[])  like useEffect it takes function and dependencies
const result = useMemo(()=>cubeNumber(number),[number])
 

  return (
    <div>
<input type="number"  value={number} onChange={(e) => setNumber(e.target.value)} />
<h1>Cube of the number: {result}</h1>
<button onClick={() =>{setCounter(counter + 1)}}>Counter + 1</button>
   <h1>Counter: {counter}</h1>
    </div>
  )
}

export default Usememo