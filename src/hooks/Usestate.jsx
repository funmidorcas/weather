import React from "react"
import { useState } from "react"

const Usestate = () => {
  const [color, setColor] = useState("Red")

 function changeColor() {
  setColor("Yellow")
 }

const [car, setCar] = useState({
  brand : "Benz",
  model:"GLE",
  year: 2025,
  color: "black"

})
 function changeCar() {
  setCar((car)=>{
    return {...car, color:"blue"}
  })
 }
 const [count, setCount] = useState(0)
  function increase(){
// setCount(count +5 )   // or 
setCount(count=> count +1)
setCount(count=> count +1)
setCount(count=> count +1) // it will add 1 at each prev count to make it + 3 
  }
  function decrease() {
    setCount(count > 0 ? count - 1: 0)
  }

  return (
    <>
      <h1>My favorite color is {color}!</h1>
      <button onClick={changeColor}>Blue</button>
      <h1>My {car.brand}</h1>
      <p>it is a {car.color} {car.model} from {car.year} </p>
      <button onClick={changeCar}>Blue</button>
      <h1>Count: {count}</h1>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </>
  )
}

export default Usestate