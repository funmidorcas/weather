import React, { useContext } from 'react'
import { Usecontext } from './Usecontext'

const Footer = () => {
  const [phone] = useContext(Usecontext)
  return (
    <div>
<h2>Footer</h2>
  <h3>Phone:{phone}</h3>
  
    </div>
  )
}

export default Footer