let form=document.querySelector("form")

let output=document.querySelector(".output")


form.addEventListener("submit",
   async (event)=>{
        event.preventDefault()
        let city=event.target.city.value

        let getdata=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0f2fb94282ad6a3dbf2387c407b74806&units=metric`)

        let getapi=await getdata.json()
        console.log(getapi);

        form.reset()


        if(getapi.cod=="404"){
            output.innerHTML=`<div><h1 class=" text-center mt-[50px] font-bold text-[30px] text-white">${getapi.message}</h1> </div>`
        }

        


        output.innerHTML=`<div><h1 class=" text-center mt-5 font-bold text-[65px] text-white">${getapi.main.temp}</h1>
        <h4><img class="mx-auto" src="http://openweathermap.org/img/w/${getapi.weather[0].icon}.png" alt=""></h4>
        <h3 class="text-center text-blue-950 font-bold">${getapi.weather[0].description}</h3>
        <h2 class="text-center font-bold text-[25px] text-white">${getapi.name}</h2>
        <div class="flex gap-5 mt-2 text-white"><h2 class="text-2xl">Humidity <br/> ${getapi.main.humidity}</h2>
        <h2 class="text-2xl">wind speed <br/> ${getapi.wind.speed}</h2>
        </div>
        </div>
`
        

        
        

    }
)