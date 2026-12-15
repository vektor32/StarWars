const fajtak = ["films", "people", "planets", "species", "vehicles", "starships"]
const szinesfajtak = ["film_card", "people_card", "planets_card", "species_card", "vehicles_card", "starships_card"]
var eredmeny = document.querySelector(".eredmeny")
var Osszes_adat = []


async function init() {
    eredmeny.innerHTML = ``
    for (let i = 0; i < fajtak.length; i++) {
        try {
            var response = await fetch("https://swapi.info/api/" + fajtak[i])
            var data = await response.json()
            if (i != 3) {
                kiir(data, i)
            }
            console.log(data)
        } catch (error) {
            alert("Hiba" + error)
        }
    }
}



document.querySelector(".bolygo_hozzaad").addEventListener("click", async () => {
    var b_nev = document.querySelector(".b_nev").value;
    var b_forg = document.querySelector(".b_forg").value;
    var b_grav = document.querySelector(".b_grav").value;
    var b_egh = document.querySelector(".b_egh").value;
    var b_felszin = document.querySelector(".b_felszin").value;
    var b_nep = document.querySelector(".b_nep").value;
    if (b_nev == "" || b_forg == "" || b_grav == "" || b_egh == "" || b_felszin == "" || b_nep == "") {
        alert("Töltse ki az összes adatot!")
    } else {
        try {
            var response = await fetch("https://reeldev.hu/api/6b111633568ec630234689/Star_Wars_API", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: String(b_nev),
                    rotation_period: String(b_forg),
                    climate: String(b_egh),
                    terrain: String(b_felszin),
                    population: String(b_nep),
                    url: "https://swapi.info/api/planets/1"
                })
            });
            var data = await response.json()
            if (data['message'] == "Data created") {
                alert("Sikeres hozáadás!")
                document.querySelector(".b_nev").value = "";
                document.querySelector(".b_forg").value = "";
                document.querySelector(".b_grav").value = "";
                document.querySelector(".b_egh").value = "";
                document.querySelector(".b_felszin").value = "";
                document.querySelector(".b_nep").value = "";
            }
        } catch (error) {
            alert(error)
        }
    }
})





function kiir(data, index) {
    for (let j = 0; j < data.length; j++) {
        var filme=(index==0 ? data[j].title : data[j].name)
       
        eredmeny.innerHTML+=`
        <div class="card ${szinesfajtak[index]} col-lg-4 mx-3 my-4" rounded-5 ">
            <img src="${getKep(filme)}" class="card-img-top">
            <div class="card-body">
                <h5 class="card-title">${filme}</h5>
                <p class="card-text">
                    <ul class="list-group-dark">
                       
                        <li class="list-group-item">A second item</li>
                        <li class="list-group-item">A third item</li>
                        <li class="list-group-item">A fourth item</li>
                        <li class="list-group-item">And a fifth one</li>
                    </ul>   
                </p>
                
            </div>
        </div>
        `
    }
}
init()
function eldont(data, index, jindex) {
    if (index==0) {
        return `<li class="list-group-item">${data[jindex].release_date}</li>`
    }
}
function getKep(nev){
    if ("img/datas/"+nev+".webp" != null) {
        return "img/datas/"+nev+".webp"
    }else{
        return"img/datas/clanker.webp"
    }
}
