const age = 18;
const licencePayee = true;

if (age >= 6 && age <= 8) {
    console.log("U9");
}

else if (age >= 9 && age <= 12) {
    console.log("U13");
}

else if (age >= 13 && age <= 15) {
    console.log("U16");
}

else if (age >= 16 && age <= 18) {
    console.log("U19");
}

else {
    console.log("Pas de catégorie pour cet âge");
}

if (!licencePayee) {
    console.log("Licence à régler avant le premier entraînement");
}