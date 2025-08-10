import { useState } from 'react'
import './styles.css'

/* Challenge

Hava durumu verileri şu anda JSX'e sabit olarak kodlanmıştır. Göreviniz, uygulamanın dinamik olabilmesi için JavaScript aracılığıyla eklemektir. 
      
    1. Günün şu anda Pazartesi, Salı veya Çarşamba olarak ayarlanmış olmasına bağlı olarak, uygulama aşağıdakiler için doğru öğeleri otomatik olarak görüntülemek üzere durumu kullanmalıdır:
        - arka plan resmi
        - emoji simgesi (☀️, 🌧️ veya ❄️)
        - hava durumu
        - düşük & yüksek sıcaklıklar
        - haftanın günü
    
    2. Test butonuna tıkladığınızda, uygulama bir sonraki gün için yukarıda listelenen doğru öğelerin tümünü weatherData array'inde göstermelidir: Pazartesi -> Salı -> Çarşamba -> Pazartesi, vb. 
    
    3. WeatherData array taşınabilir, ancak başka bir şekilde değiştirilmemelidir. 
       
    4. Kod düzenli ve kolay anlaşılır olmalıdır. 
*/

export default function App() {
  const weatherData = [
    {
      id: 0,
      day: 'Pazartesi',
      condition: 'Güneşli',
      lowTemp: 20,
      highTemp: 38,
    },
    {
      id: 1,
      day: 'Salı',
      condition: 'Yağmurlu',
      lowTemp: 8,
      highTemp: 15,
    },
    {
      id: 2,
      day: 'Çarşamba',
      condition: 'Karlı',
      lowTemp: -5,
      highTemp: 3,
    },
  ]

  const [dayIndex, setDayIndex] = useState(0)
  const currentDay = weatherData[dayIndex]

  const getEmoji = (condition) => {
    switch (condition) {
      case 'Güneşli':
        return '☀️'
      case 'Yağmurlu':
        return '🌧️'
      case 'Karlı':
        return '❄️'
      default:
        return ''
    }
  }

  const getBackgroundClass = (condition) => {
    switch (condition) {
      case 'Güneşli':
        return 'güneşli-background'
      case 'Yağmurlu':
        return 'yağmurlu-background'
      case 'Karlı':
        return 'karlı-background'
      default:
        return ''
    }
  }

  const handleNextDay = () => {
    setDayIndex((pre) => (pre + 1) % weatherData.length)
  }

  return (
    <div
      className={`app-container ${getBackgroundClass(currentDay.condition)}`}
    >
      <div className="weather-container">
        <div className="icon">{getEmoji(currentDay.condition)}</div>
        <div className="condition-text">{currentDay.condition}</div>
        <div className="temp-range-container">
          <div className="low-temp-container">
            <p className="low-temp-data">{currentDay.lowTemp}°</p>
            <p>En Düşük</p>
          </div>
          <div className="high-temp-container">
            <p className="high-temp-data">{currentDay.highTemp}°</p>
            <p>En Yüksek</p>
          </div>
        </div>
        <div className="day">{currentDay.day}</div>
      </div>
      <button onClick={handleNextDay}>Test</button>
    </div>
  )
}
