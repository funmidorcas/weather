import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UsecontextProvider from "./context/Usecontext.jsx"

// createRoot(document.getElementById('root')).render(
//   // <StrictMode>
//   < UsecontextProvider>
//       <App />

//   </UsecontextProvider>
//   // </StrictMode>,
// )



import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UsecontextProvider>
      <Router>
        <App />
      </Router>
    </UsecontextProvider>
  </StrictMode>
);