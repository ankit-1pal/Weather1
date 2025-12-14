function checkWeather(){
 
    let city = document.querySelector("input").value
 
    if(city.trim()=="") return;
 
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=412b492bf8de4497ae193119252801&q=${city}`)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        document.getElementById("city").textContent = data.location.name +"," + data.location.region + "," +data.location.country
 
        document.getElementById("temp").textContent = "Temperature: "+ data.current.temp_c +"°C"
 
 
        document.getElementById("wind").textContent = "Wind Speed: "+ data.current.wind_kph +" km/hr"
    })
}
