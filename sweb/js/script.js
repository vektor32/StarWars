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




var carousel = document.querySelector("#carousel");

document.querySelector("#right").addEventListener("click", () => {
    carousel.scrollBy({
        left: 500,
        behavior: "smooth"
    });
});

document.querySelector("#left").addEventListener("click", () => {
    carousel.scrollBy({
        left: -500,
        behavior: "smooth"
    });
});


var isDown = false;
var startX;
var scrollLeft;

carousel.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX;
    scrollLeft = carousel.scrollLeft;
});

carousel.addEventListener("mouseleave", () => {
    isDown = false;
});

carousel.addEventListener("mouseup", () => {
    isDown = false;
});

carousel.addEventListener("mousemove", (e) => {
    if (!isDown) return;

    e.preventDefault();

    var x = e.pageX;
    var walk = (x - startX) * 1.5;

    carousel.scrollLeft = scrollLeft - walk;
});
