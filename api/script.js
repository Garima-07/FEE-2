const apiKey = "3c9029f39f49049fe10adcd8f0df79a1";

async function getWeather(){

    let city=document.getElementById("city").value;

    if(city==""){
        alert("Enter City");
        return;
    }

    let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response=await fetch(url);

    let data=await response.json();

    if(data.cod!=200){

        alert("City not found");
        return;

    }

    document.getElementById("result").style.display="block";

    document.getElementById("cityName").innerHTML=data.name;

    document.getElementById("temp").innerHTML=Math.round(data.main.temp)+"°C";

    document.getElementById("condition").innerHTML=data.weather[0].description;

    document.getElementById("humidity").innerHTML=data.main.humidity+"%";

    document.getElementById("wind").innerHTML=data.wind.speed+" km/h";

    document.getElementById("feels").innerHTML=Math.round(data.main.feels_like)+"°C";

    document.getElementById("icon").src=
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

}