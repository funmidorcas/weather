import React from 'react'
import { createContext } from 'react'

export const Usecontext = createContext()

const UsecontextProvider = (props) => {
const phone ="+1 123456789"
const name = "Funmitedev"

  return (
<Usecontext.Provider value={[phone, name]}>
  {/* if single data value={phone}, if more than 1 value={[phone, name]} */}
    {props.children}
    </Usecontext.Provider>

  )
}

export default UsecontextProvider