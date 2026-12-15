document.querySelector(".bolygo_hozzaad").addEventListener("click", async () => {
    var b_nev = document.querySelector(".b_nev").value;
    var b_forg = document.querySelector(".b_forg").value;
    var b_grav = document.querySelector(".b_grav").value;
    var b_egh = document.querySelector(".b_egh").value;
    var b_felszin = document.querySelector(".b_felszin").value;
    var b_nep = document.querySelector(".b_nep").value;
    var url_ = "https://swapi.info/api/planets/"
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
                    url: String(url_)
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




document.querySelector(".karakter_hozzaad").addEventListener("click", async () => {
    var k_nev = document.querySelector(".k_nev").value;
    var k_magas = document.querySelector(".k_magas").value;
    var k_gen = document.querySelector(".k_gen").value;
    var k_born = document.querySelector(".k_born").value;
    var k_hely = document.querySelector(".k_hely").value;
    var url_ = "https://swapi.info/api/people"

    if (k_nev == "" || k_magas == "" || k_gen == "" || k_born == "" || k_hely == "") {
        alert("Töltse ki az összes adatot!")
    } else {
        try {
            var response = await fetch("https://reeldev.hu/api/6b111633568ec630234689/Star_Wars_API", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: String(k_nev),
                    height: String(k_magas),
                    birth_year: String(k_born),
                    gender: String(k_gen),
                    homeworld: String(k_hely),
                    url: String(url_)
                })
            });
            var data = await response.json()
            if (data['message'] == "Data created") {
                alert("Sikeres hozáadás!")
                document.querySelector(".k_nev").value = "";
                document.querySelector(".k_magas").value = "";
                document.querySelector(".k_gen").value = "";
                document.querySelector(".k_born").value = "";
                document.querySelector(".k_hely").value = "";
            }
        } catch (error) {
            alert(error)
        }
    }
})



document.querySelector(".film_hozzaad").addEventListener("click", async () => {
    var f_cim = document.querySelector(".f_cim").value;
    var f_rendezo = document.querySelector(".f_rendezo").value;
    var f_produc = document.querySelector(".f_produc").value;
    var f_ev = document.querySelector(".k_born").value;
    var url_ = "https://swapi.info/api/films"

    if (f_cim == "" || f_rendezo == "" || f_produc == "" || f_ev == "") {
        alert("Töltse ki az összes adatot!")
    } else {
        try {
            var response = await fetch("https://reeldev.hu/api/6b111633568ec630234689/Star_Wars_API", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: String(f_cim),
                    director: String(f_rendezo),
                    producer: String(f_produc),
                    release_date: String(f_ev),
                    url: String(url_)
                })
            });
            var data = await response.json()
            if (data['message'] == "Data created") {
                alert("Sikeres hozáadás!")
                document.querySelector(".f_cim").value = "";
                document.querySelector(".f_rendezo").value = "";
                document.querySelector(".f_produc").value = "";
                document.querySelector(".f_ev").value = "";
            }
        } catch (error) {
            alert(error)
        }
    }
})



document.querySelector(".jarmu_hozzaad").addEventListener("click", async () => {
    var j_nev = document.querySelector(".j_nev").value;
    var j_modell = document.querySelector(".j_modell").value;
    var j_manufacturer = document.querySelector(".j_manufacturer").value;
    var j_max = document.querySelector(".j_max").value;
    var j_crew = document.querySelector(".j_crew").value;
    var j_price = document.querySelector(".j_price").value;
    var url_ = "https://swapi.info/api/films"

    if (j_nev == "" || j_modell == "" || j_manufacturer == "" || j_max == "" || j_crew == "" || j_price == "") {
        alert("Töltse ki az összes adatot!")
    } else {
        try {
            var response = await fetch("https://reeldev.hu/api/6b111633568ec630234689/Star_Wars_API", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: String(j_nev),
                    model: String(j_modell),
                    manufacturer: String(j_manufacturer),
                    max_atmosphering_speed: String(j_max),
                    crew: String(j_crew),
                    cost_in_credits: String(j_price),
                    url: String(url_)
                })
            });
            var data = await response.json()
            if (data['message'] == "Data created") {
                alert("Sikeres hozáadás!")
                document.querySelector(".j_nev").value = "";
                document.querySelector(".j_modell").value = "";
                document.querySelector(".j_manufacturer").value = "";
                document.querySelector(".j_max").value = "";
                document.querySelector(".j_crew").value = "";
                document.querySelector(".j_price").value = "";
            }
        } catch (error) {
            alert(error)
        }
    }
})