const bolygo = new Bolygo("Tatooine","23","arid","desert","200000","https://swapi.dev/api/planets/1/");

console.assert(bolygo.getName() === "Tatooine", "getName failed");
console.assert(bolygo.getRotation_period() === "23", "getRotation_period failed");
console.assert(bolygo.getClimate() === "arid", "getClimate failed");
console.assert(bolygo.getTerrain() === "desert", "getTerrain failed");
console.assert(bolygo.getPopulation() === "200000", "getPopulation failed");
console.assert(bolygo.getUrl() === "https://swapi.dev/api/planets/1/", "getUrl failed");

bolygo.setName("Hoth");
bolygo.setRotation_period("23");
bolygo.setClimate("frozen");
bolygo.setTerrain("tundra, ice caves, mountain ranges");
bolygo.setPopulation("unknown");
bolygo.setUrl("https://swapi.dev/api/planets/4/");

console.assert(bolygo.getName() === "Hoth", "setName failed");
console.assert(bolygo.getRotation_period() === "23", "setRotation_period failed");
console.assert(bolygo.getClimate() === "frozen", "setClimate failed");
console.assert(bolygo.getTerrain() === "tundra, ice caves, mountain ranges", "setTerrain failed");
console.assert(bolygo.getPopulation() === "unknown", "setPopulation failed");
console.assert(bolygo.getUrl() === "https://swapi.dev/api/planets/4/", "setUrl failed");

console.log(bolygo.toString());