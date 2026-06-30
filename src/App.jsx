import { useState } from 'react'
import axios from 'axios'
import { Search, Thermometer, Droplets, Wind } from 'lucide-react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([]) // Novo estado para os 5 dias
  const [error, setError] = useState('')

  const apiKey = "0e013a47df3e5dd0871e61582ac84759" 

  async function searchCity(targetCity) {
    if (!targetCity) return

    try {
      setError('')
      setWeather(null) 
      setForecast([]) // Limpa a previsão anterior

      // 1. Requisição do clima atual
      const urlWeather = `https://api.openweathermap.org/data/2.5/weather?q=${targetCity}&appid=${apiKey}&lang=pt_br&units=metric`
      const responseWeather = await axios.get(urlWeather)

      // 2. Requisição da previsão de 5 dias
      const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${targetCity}&appid=${apiKey}&lang=pt_br&units=metric`
      const responseForecast = await axios.get(urlForecast)

      // Filtrando para pegar apenas uma previsão por dia (filtrando pelo horário das 12:00:00)
      const dailyData = responseForecast.data.list.filter((item) => 
        item.dt_txt.includes("12:00:00")
      )

      setTimeout(() => {
        setWeather(responseWeather.data)
        setForecast(dailyData) // Salva os 5 dias filtrados
      }, 50)

    } catch (err) {
      setError('Cidade não encontrada. Tente novamente.')
      setWeather(null)
      setForecast([])
    }
  }

  // Função auxiliar para formatar o nome dos dias da semana (ex: Ter, Qua)
  function formatDay(dateTxt) {
    const date = new Date(dateTxt)
    return date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')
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
                e.preventDefault()
                const currentCity = city
                setCity('') 
                searchCity(currentCity) 
              }
            }}
          />
          <button onClick={() => {
            const currentCity = city
            setCity('') 
            searchCity(currentCity) 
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

        {/* NOVA SEÇÃO: Previsão de 5 dias */}
        {forecast.length > 0 && (
          <div className="forecast-container">
            <h4>Previsão para os próximos dias</h4>
            <div className="forecast-grid">
              {forecast.map((day) => (
                <div key={day.dt} className="forecast-item">
                  <span className="forecast-day">{formatDay(day.dt_txt)}</span>
                  <img 
                    src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} 
                    alt="Ícone clima" 
                  />
                  <span className="forecast-temp">{Math.round(day.main.temp)}°C</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App