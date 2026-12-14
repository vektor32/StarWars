const felhasznalo = new Felhasznalo("Anna","Kiss","anna_k","anna.kiss@example.com");

console.assert(felhasznalo.getKeresztNev() === "Anna", "getKeresztNev failed");
console.assert(felhasznalo.getVezetekNev() === "Kiss", "getVezetekNev failed");
console.assert(felhasznalo.getFelhasznaloNev() === "anna_k", "getFelhasznaloNev failed");
console.assert(felhasznalo.getEmail() === "anna.kiss@example.com", "getEmail failed");

console.assert(felhasznalo.setKeresztNev("Péter") === true, "valid setKeresztNev failed");
console.assert(felhasznalo.setVezetekNev("Nagy") === true, "valid setVezetekNev failed");
console.assert(felhasznalo.setFelhasznaloNev("pnagy") === true, "valid setFelhasznaloNev failed");
console.assert(felhasznalo.setEmail("peter.nagy99@example.org") === true, "valid setEmail failed");

console.assert(felhasznalo.getKeresztNev() === "Péter", "updated getKeresztNev failed");
console.assert(felhasznalo.getVezetekNev() === "Nagy", "updated getVezetekNev failed");
console.assert(felhasznalo.getFelhasznaloNev() === "pnagy", "updated getFelhasznaloNev failed");
console.assert(felhasznalo.getEmail() === "peter.nagy99@example.org", "updated getEmail failed");


console.assert(felhasznalo.setKeresztNev("pé") === false, "invalid setKeresztNev failed");
console.assert(felhasznalo.setVezetekNev("na") === false, "invalid setVezetekNev failed");
console.assert(felhasznalo.setFelhasznaloNev("a") === false, "invalid setFelhasznaloNev failed");
console.assert(felhasznalo.setEmail("Invalid@Email.com") === false, "invalid setEmail failed");

console.assert(felhasznalo.getKeresztNev() === "Péter", "getKeresztNev changed after invalid set");
console.assert(felhasznalo.getVezetekNev() === "Nagy", "getVezetekNev changed after invalid set");
console.assert(felhasznalo.getFelhasznaloNev() === "pnagy", "getFelhasznaloNev changed after invalid set");
console.assert(felhasznalo.getEmail() === "peter.nagy99@example.org", "getEmail changed after invalid set");

console.log(felhasznalo.toString());