const button = document.getElementById("searchbutton");
const input = document.getElementById("cityinput");

const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");

const buttonLocation = document.getElementById("getLocation");

async function getData(cityName) {
    const promise= await fetch(`https://api.weatherapi.com/v1/current.json?key=186eef0d950f485081712518252008&q=${cityName}&aqi=yes`);
    return await promise.json()
}

button.addEventListener("click", async () => {
    const value = input.value;
    const result = await getData(value);
    cityName.innerText=`Location -${result.location.name},${result.location.region},${result.location.country}`
    cityTime.innerText= `Date & Time -${result.location.localtime}`;
    cityTemp.innerText= `Temperature - ${result.current.temp_c}°C`;
})

function gotLocation (position) {
    console.log(position);
}

// function failedToGet () {
//     console.log("There was some issue");
// }

buttonLocation.addEventListener("click", async () => {
    navigator.geolocation.getCurrentPosition((gotLocation));
})