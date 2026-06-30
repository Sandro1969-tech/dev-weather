import { useState } from 'react'
import axios from 'axios'
import { Search, CloudSun, Thermometer, Droplets, Wind } from 'lucide-react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  const apiKey = "0e013a47df3e5dd0871e61582ac84759" // Substitua pela sua chave da OpenWeatherMap

  async function searchCity() {
  if (!city) return

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=pt_br&units=metric`

  try {
    setError('') // Limpa qualquer erro anterior
    const response = await axios.get(url)
    setWeather(response.data) // Atualiza com os novos dados da nova cidade
  } catch (err) {
    setError('Cidade não encontrada. Tente novamente.')
    setWeather(null)
  }
}

  return (
    <div className="app-container">
      <div className="weather-card">
        <h2>DevWeather 🌤️</h2>
        
<div className="search-box">
  <input 
    type="text" 
    placeholder="Digite o nome da cidade..." 
    value={city}
    onChange={(e) => setCity(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === 'Enter') {
        e.preventDefault() // Evita que o navegador tente recarregar a página
        searchCity()
        setCity('') // Limpa o campo para a próxima busca
      }
    }}
  />
  <button onClick={() => {
    searchCity()
    setCity('') // Limpa o campo ao clicar no botão também
  }}>
    <Search size={20} />
  </button>
</div>
        {error && <p className="error-message">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h3>{weather.name}, {weather.sys.country}</h3>
            
            <div className="temp-main">
              <img 
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
                alt="Condição do tempo" 
              />
              <span className="temperature">{Math.round(weather.main.temp)}°C</span>
            </div>
            
            <p className="description">{weather.weather[0].description}</p>

            <div className="details-grid">
              <div className="detail-item">
                <Thermometer size={20} />
                <span>Sensação: {Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="detail-item">
                <Droplets size={20} />
                <span>Umidade: {weather.main.humidity}%</span>
              </div>
              <div className="detail-item">
                <Wind size={20} />
                <span>Vento: {Math.round(weather.wind.speed * 3.6)} km/h</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App