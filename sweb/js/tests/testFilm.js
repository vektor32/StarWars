const film = new Film("A New Hope",4,"George Lucas","Gary Kurtz, Rick McCallum","1977-05-25","https://swapi.dev/api/films/1/");

console.assert(film.getTitle() === "A New Hope", "getTitle failed");
console.assert(film.getName() === "A New Hope", "getName failed");
console.assert(film.getId() === 4, "getId failed");
console.assert(film.getDirector() === "George Lucas", "getDirector failed");
console.assert(film.getProducer() === "Gary Kurtz, Rick McCallum", "getProducer failed");
console.assert(film.getRelease_date() === "1977-05-25", "getRelease_date failed");
console.assert(film.getUrl() === "https://swapi.dev/api/films/1/", "getUrl failed");

film.setTitle("The Empire Strikes Back");
film.setId(5);
film.setDirector("Irvin Kershner");
film.setProducer("Gary Kurtz");
film.setRelease_date("1980-05-17");
film.setUrl("https://swapi.dev/api/films/2/");

console.assert(film.getTitle() === "The Empire Strikes Back", "setTitle failed");
console.assert(film.getName() === "The Empire Strikes Back", "setName via setTitle failed");
console.assert(film.getId() === 5, "setId failed");
console.assert(film.getDirector() === "Irvin Kershner", "setDirector failed");
console.assert(film.getProducer() === "Gary Kurtz", "setProducer failed");
console.assert(film.getRelease_date() === "1980-05-17", "setRelease_date failed");
console.assert(film.getUrl() === "https://swapi.dev/api/films/2/", "setUrl failed");

console.log(film.toString());