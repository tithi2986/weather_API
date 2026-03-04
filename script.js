document.getElementById("btn").addEventListener("click", getWeather);

function resetWeather() {
  document.getElementById("cityDisplay").innerHTML = "---";
  document.getElementById("temp").innerHTML = "--°C";
  document.getElementById("humidity").innerHTML = "--%";
  document.getElementById("speed").innerHTML = "-- km/h";
  document.getElementById("minmax").innerHTML = "--°C / --°C";
  document.getElementById("icon").style.display = "none";
  document.getElementById("cityName").value = "";
}

async function getWeather() {
  var city = document.getElementById("cityName").value;

  if (city == "") {
    alert("Enter city name");
    resetWeather();
    return;
  }

  var apiKey = "024ced2b4c81550d546f502bbf3d8449";
  var apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?q=" +
    city +
    "&appid=" +
    apiKey +
    "&units=metric";

  try {
    var res = await fetch(apiUrl);
    var data = await res.json();

    if (data.cod == 404) {
      alert("City not found");
      resetWeather();
      return;
    }

    document.getElementById("cityDisplay").innerHTML =
      data.name + ", " + data.sys.country;

    document.getElementById("temp").innerHTML =
      data.main.temp + "°C";

    document.getElementById("humidity").innerHTML =
      data.main.humidity + "%";

    document.getElementById("speed").innerHTML =
      data.wind.speed + " km/h";

    document.getElementById("minmax").innerHTML =
      data.main.temp_min + "°C / " + data.main.temp_max + "°C";

    document.getElementById("icon").src =
      "https://openweathermap.org/img/wn/" +
      data.weather[0].icon +
      "@4x.png";

    document.getElementById("icon").style.display = "block";
  } catch {
    alert("Error while fetching data");
    resetWeather();
  }
}