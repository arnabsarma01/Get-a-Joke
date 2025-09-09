document.addEventListener("DOMContentLoaded",()=>{
    let getanimeBtn=document.getElementById("get-anime-btn")
    let animeInfo=document.getElementById("anime-info")
    let animeNameDisplay=document.getElementById("anime-name")
    let errorMsg=document.getElementById("error-msg")

    getanimeBtn.addEventListener("click",async()=>{
        try {
            
            let jokeData=await fetchJoke()
            displayJokes(jokeData);

        } catch (error) {
            showError()
        }


        

    })

    async function fetchJoke(){
        const url=`https://v2.jokeapi.dev/joke/Any?type=single`

        let response=await fetch(url)
        // console.log(response);

        if(!response.ok){
            throw new Error("Joke not found")

        }

        const data=await response.json()
        // console.log(data);

        return data
        
        
    }


    function displayJokes(data){
        console.log(data);
        const {joke}=data
        animeNameDisplay.textContent=joke


        animeInfo.classList.remove('hidden')
        errorMsg.classList.add('hidden')
    }


    function showError(){
        animeInfo.classList.remove('hidden')
        errorMsg.classList.remove('hidden')
    }

    
})