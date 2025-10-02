

// 1. Fetch api Chucknorris
fetch("https://api.chucknorris.io/jokes/random").then(res=>res.json())
.then(joke_obj=>{
    console.log(joke_obj.value);
})

// 2. Fetch API Pokemon

// 2.1 Au démarrage de l'application
fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/100").then(res=>res.json())
.then(allPokemons_arr=>{
    console.log(allPokemons_arr);
});

// 2.2 Lors d'un Event
const inputSearch = document.querySelector(".search");

inputSearch.addEventListener("change",function(){
    fetch("https://pokebuildapi.fr/api/v1/pokemon/"+inputSearch.value).then(res=>res.json())
    .then(pokemon_obj=>{
        console.log(pokemon_obj);
    });
})



// 3. Fetch API Meteo
fetch("https://api.open-meteo.com/v1/forecast?latitude=43.60&longitude=1.44&hourly=temperature_2m&current=temperature_2m")
.then(res=>res.json())
.then(meteoData_obj=>{
    console.log(meteoData_obj);
    const currentTemp = meteoData_obj.current.temperature_2m;
    console.log(currentTemp);
})



