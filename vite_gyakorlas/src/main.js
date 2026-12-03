import 'bootstrap/dist/css/bootstrap.css'
import './style.css'

async function init() {
  const response = await fetch("/forecast.json")
  const adatok = await response.json()

  for (const adat of adatok)
  {
    const tab = document.getElementById('t');
    const d = document.createElement('div') 
    const top = document.createElement('h5')
    const tex = document.createElement('p')
    const taxi = document.createElement('p')

    top.textContent = adat.temperature;
    tex.textContent = adat.weather
    taxi.textContent = adat.wind;
    d.classList = "card"
    top.classList = "card-text"
    tex.classList = "card-text"
    taxi.classList = "card-text"
    d.style = "width: 18rem;"

    tab.appendChild(d);
    d.appendChild(top);
    d.appendChild(tex);
    d.appendChild(taxi)

  }
}
init();