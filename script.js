let api = {
  key: "b907f5afff57636f8ed056e2b4edf86a",
  base: "https://api.openweathermap.org/data/2.5/"
};

let search = document.querySelector(".search");

/* Handle form submit */
document.querySelector("form").addEventListener("submit", getInput);

function getInput(event) {
  event.preventDefault();
  getData(search.value.trim());
}

/* Fetch weather data */
function getData(city) {
  if (city === "") {
    document.querySelector(".error").textContent =
      "Please enter a city name";
    return;
  }

  fetch(`${api.base}weather?q=${city}&units=metric&appid=${api.key}`)
    .then(response => response.json())
    .then(displayData)
    .catch(() => {
      document.querySelector(".error").textContent =
        "Unable to fetch data";
    });
}

/* Display weather data */
function displayData(response) {
  if (response.cod === "404") {
    document.querySelector(".error").textContent =
      "Please enter a valid city name";
    return;
  }

  document.querySelector(".error").textContent = "";

  document.querySelector(".city").textContent =
    `${response.name}, ${response.sys.country}`;

  let today = new Date();
  document.querySelector(".date").textContent = getDates(today);

  document.querySelector(".temp").textContent =
    `Temp : ${Math.round(response.main.temp)} °C`;

  document.querySelector(".weather").textContent =
    `Weather : ${response.weather[0].main}`;

  document.querySelector(".temp-range").textContent =
    `Temp Range : ${Math.round(response.main.temp_min)}°C / ${Math.round(response.main.temp_max)}°C`;

  document.querySelector(".weather-icon").src =
    `https://openweathermap.org/img/wn/${response.weather[0].icon}@2x.png`;

  /* Show weather section */
  document.querySelector("section").style.display = "block";
}

/* Format date */
function getDates(d) {
  let months = ["Jan","Feb","Mar","Apr","May","June","July","Aug","Sep","Oct","Nov","Dec"];
  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}
