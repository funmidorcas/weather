import React, { useEffect, useLayoutEffect} from 'react'

const Uselayouteffect = () => {
  
    useEffect(()=>{
        console.log("use effect is here")
    },[])
    useLayoutEffect(() => {
     console.log("use layout effect")
      
    }, [])


  return (
    <div>
<h2>Test message</h2>
{Array(4).fill("").map((item, index) =>(
<li key={index}>{Math.pow(Math.random(), 10)}</li>))}
    </div>
  )
}

export default Uselayouteffect