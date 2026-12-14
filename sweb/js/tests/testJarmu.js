const jarmu = new Jarmu("Sand Crawler","Digger Crawler","Corellia Mining Corporation","150000","30","46","https://swapi.dev/api/vehicles/4/");

console.assert(jarmu.getName() === "Sand Crawler", "getName failed");
console.assert(jarmu.getModel() === "Digger Crawler", "getModel failed");
console.assert(jarmu.getManufacturer() === "Corellia Mining Corporation", "getManufacturer failed");
console.assert(jarmu.getCost() === "150000", "getCost failed");
console.assert(jarmu.getMaxSpeed() === "30", "getMaxSpeed failed");
console.assert(jarmu.getCrew() === "46", "getCrew failed");
console.assert(jarmu.getUrl() === "https://swapi.dev/api/vehicles/4/", "getUrl failed");

jarmu.setName("X-34 landspeeder");
jarmu.setModel("X-34 landspeeder");
jarmu.setManufacturer("SoroSuub Corporation");
jarmu.setCost("10550");
jarmu.setMaxSpeed("250");
jarmu.setCrew("1");
jarmu.setUrl("https://swapi.dev/api/vehicles/7/");

console.assert(jarmu.getName() === "X-34 landspeeder", "setName failed");
console.assert(jarmu.getModel() === "X-34 landspeeder", "setModel failed");
console.assert(jarmu.getManufacturer() === "SoroSuub Corporation", "setManufacturer failed");
console.assert(jarmu.getCost() === "10550", "setCost failed");
console.assert(jarmu.getMaxSpeed() === "250", "setMaxSpeed failed");
console.assert(jarmu.getCrew() === "1", "setCrew failed");
console.assert(jarmu.getUrl() === "https://swapi.dev/api/vehicles/7/", "setUrl failed");

console.log(jarmu.toString());