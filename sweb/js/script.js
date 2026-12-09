const fajtak=["films","people","planets","species","vehicles", "starships"]
var eredmeny=document.querySelector(".eredmeny")
async function init() {
    eredmeny.innerHTML=``
    for (let i = 0; i < fajtak.length; i++) {
        try {
            var response = await fetch("https://swapi.info/api/"+fajtak[i])
            var data = await response.json()
            kiir(data, i)
            console.log(data)
        } catch (error) {
            alert("Hiba" + error)
        }
    }
}
function kiir(data, index) {
    for (let j = 0; i < data.length; j++) {
        eredmeny.innerHTML+=`
        <div class="card" style="width: 18rem;">
            <img src="..." class="card-img-top" alt="...">
            <div class="card-body">
                <h5 class="card-title">`(index==0 ? "title" : "name")`</h5>
                <p class="card-text"></p>
                
            </div>
        </div>
        `

    }
}
init()