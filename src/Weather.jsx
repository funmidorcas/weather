import React from 'react'
import { useState, useEffect, useRef } from "react"
import { FaSearch } from 'react-icons/fa'


 const Weather = () => {
const inputRef = useRef()

  const [weatherData, setWeatherData] = useState(false)
// const allIcons = {
//   "01d": clear_icon,
//   "01n": clear_icon,
//   "02d": clear_icon,
//   "02n": clear_icon,
//   "03d": clear_icon,
//   "03n": clear_icon,


// }


const search = async (city) => {
  if(city === ""){
    alert("Enter city name")
    return
  }
  try {
    const API_KEY = import.meta.env.VITE_APP_ID;
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);


    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      // throw new Error("City not found or invalid API key");
      alert(data.message)
      return
    }


    // const icon = allIcons[data.weather[0].icon || clear_icon]
    setWeatherData({
      humidity:data.main.humidity,
      windSpeed:data.wind.speed,
      temperature:Math.floor(data.main.temp),
      location:data.name,
      // icon: icon
    })

  } catch (error) {
    setWeatherData(false)
    console.error("error has occur");

  }
}

useEffect(() => {
    search("Lagos");
  }, []);
  return (
    <div className="weather">
  <div className="search-bar">
    <input ref={inputRef} type="text" placeholder='search' />
   <button onClick={() =>search(inputRef.current.value)}>
    <FaSearch />
   </button>
  </div>

  {weatherData? <>
    <img src="https://as1.ftcdn.net/v2/jpg/05/86/55/74/1000_F_586557430_pcOsSfxyn22FUYf6OcPmpWNFRtaWlXFF.webp" alt="" className='weather-icon'/>
 {/* <img src={weatherData.icon} alt="" /> */}
  <p className='temperature'>{weatherData.temperature}</p>
  <p className='location'>{weatherData.location}</p>

  <div className="weather-data">
    <div className='col'>
      <img className='humidity-img' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjhB6ZJWJqAIoI7OPJ5X5RzG5H3qCq9P1IRA&s" alt="" />
  {/* <img src={weatherData.icon} alt="" /> */}
    <div>
      <p>{weatherData.humidity}</p><span>Humidity</span>
    </div>
    </div>
    <div className='col'>
      <img className='humidity-img' src="https://media.istockphoto.com/id/1152129412/vector/water-waves-logo-design-vector-icon.jpg?s=612x612&w=0&k=20&c=ECpNUCEoa9GQtwuIpI3qJ9NW_In6UW_DmSg33JNaAxU=" alt="" />
    <div>
      <p>{weatherData.windSpeed} Km/h</p><span>Wind Speed</span>
    </div>
    </div>
  </div>


  
  </>:<></>}

    </div>
  )
}

export default Weather