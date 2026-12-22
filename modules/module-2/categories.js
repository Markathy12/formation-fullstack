const age = 20;
const licencePayee = true;

if (age < 6) {
    console.log("Pas de catégorie");
} else if (age <= 8) {
    console.log("U9");
} else if (age <= 12) {
    console.log("U13");
} else if (age <= 15) {
    console.log("U16");
} else if (age <= 18) {
    console.log("U19");
} else {
    console.log("Pas de catégorie");
}
