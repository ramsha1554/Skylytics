import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useState } from "react";

const API_KEY = "78a2609f30031a3f6d301fa7b7a7b460";
const API = (city) => `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

function MyApp() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState(null);

  const handleInput = (e) => setSearch(e.target.value);

  const myFetch = async () => {
    if (!search) return; // prevent empty search
    try {
      const response = await fetch(API(search));
      const result = await response.json();
      setData(result);
      setSearch("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-200 via-blue-100 to-white flex items-center justify-center flex-col p-6 text-center">

      <div className="flex gap-3 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter city name"
          value={search}
          onChange={handleInput}
          className="flex-1 px-5 py-3 rounded-full border-2 border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg text-gray-800 placeholder-gray-500 shadow-sm transition-all duration-200"
        />
        <button
          onClick={myFetch}
          className="px-5 py-3 rounded-full bg-blue-400 text-white hover:bg-blue-600 flex items-center justify-center shadow-md transition-all duration-200"
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>

   
      {data && data.weather && (
        <div
          className="w-full max-w-md rounded-2xl shadow-lg p-8 flex flex-col items-center transition-transform duration-300 hover:scale-105 relative overflow-hidden"
          style={{
            backgroundImage: `url("https://source.unsplash.com/600x400/?${data.weather[0].main}")`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
  
          <div className="absolute inset-0 bg-gray-700 bg-opacity-30 rounded-2xl"></div>

          <div className="relative z-10 text-white flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-2">{data.name}</h1>
            <h2 className="text-2xl font-semibold mb-1">{data.weather[0].main}</h2>
            <p className="text-lg mb-3 capitalize">{data.weather[0].description}</p>

     
            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt={data.weather[0].description}
              className="w-24 h-24 mb-2"
            />

            <p className="text-3xl font-bold">{Math.trunc(data.main.temp)}°C</p>
            <p className="text-md mt-1">
              Feels like: {Math.trunc(data.main.feels_like)}°C | Humidity: {data.main.humidity}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyApp;
