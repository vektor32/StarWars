const karakter = new Karakter("Luke Skywalker","172","19BBY","male","https://swapi.dev/api/planets/1/","https://swapi.dev/api/people/1/");

console.assert(karakter.getName() === "Luke Skywalker", "getName failed");
console.assert(karakter.getHeight() === "172", "getHeight failed");
console.assert(karakter.getBirth_year() === "19BBY", "getBirth_year failed");
console.assert(karakter.getGender() === "male", "getGender failed");
console.assert(karakter.getHomeworld() === "https://swapi.dev/api/planets/1/", "getHomeworld failed");
console.assert(karakter.getUrl() === "https://swapi.dev/api/people/1/", "getUrl failed");

karakter.setName("Leia Organa");
karakter.setHeight("150");
karakter.setBirth_year("19BBY");
karakter.setGender("female");
karakter.setHomeworld("https://swapi.dev/api/planets/2/");
karakter.setUrl("https://swapi.dev/api/people/5/");

console.assert(karakter.getName() === "Leia Organa", "setName failed");
console.assert(karakter.getHeight() === "150", "setHeight failed");
console.assert(karakter.getBirth_year() === "19BBY", "setBirth_year failed");
console.assert(karakter.getGender() === "female", "setGender failed");
console.assert(karakter.getHomeworld() === "https://swapi.dev/api/planets/2/", "setHomeworld failed");
console.assert(karakter.getUrl() === "https://swapi.dev/api/people/5/", "setUrl failed");

console.log(karakter.toString());