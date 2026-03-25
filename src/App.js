import {useState, useEffect} from "react";
import "./App.css";
import { CiSearch } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";

function App(){
 const [city,setCity]=useState("");
  const [weather,setWeather]=useState(null);

  const getCity=(e)=>{
    setCity(e.target.value);

  } 

  const getWeather = async () => {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=989981cf4c9d4f18bb1101050262403&q=${city}`
    );
    const data = await res.json();

    if (data.error) {
      alert("City not found ❌");
      return;
    }

    setWeather(data);
  };
    const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };
  


  return(
    <>
    <div className="container">
     <div className="search-box">
    <input type="text" placeholder="Enter a city name..." value={city} onChange={getCity}  onKeyDown={handleKeyDown} className="search" ></input>
      <button onClick={getWeather} className="btn"><CiSearch className="icon" /></button>
      </div>
      <div className="content">
      {weather && weather.current && (
        <div>
             <img src={weather.current.condition.icon} alt="weather icon" className="image" />
          <h2 className="ciname"><IoLocationOutline />
 {weather.location.name}</h2>
          <h3> {weather.current.temp_c}°C</h3>
          <p>Condition: {weather.current.condition.text}</p>
       
        </div>

      )} 
      </div>
       </div>
    </>
   
  )
}
export default App;