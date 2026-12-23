for (let tour = 2; tour <= 10; tour = tour + 2 ) {
    console.log(`tour du terrain N° ${tour}`);
}

let distance = 0;

for (let tour = 1; tour <= 10; tour++) {
    distance = distance + 400;
}

console.log(`Distance totale : ${distance} mètres`);


let distanceWhile = 0;
let tours = 0;

while (distanceWhile < 2800) {
    distanceWhile = distanceWhile + 400;
    tours = tours + 1;
}

console.log(`${tours} tours pour ${distanceWhile} mètres`);


const equipes = ["U9", "U13", "U16", "U19"];

for (const equipe of equipes) {
    console.log(`Entraînement de l'équipe ${equipe}`);
}

const taches = ["Apprendre", "Travailler","Manger"];
taches.push('Dormir');
for (const tache of taches) {
    console.log(`A faire : ${tache}`);
}

console.log(`Tu as ${taches.length} taches`);