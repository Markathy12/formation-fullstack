for (let tour = 3; tour <= 10; tour = tour + 2 ) {
    console.log(`tour du terrain N° ${tour}`);
}

let distance = 0;

for (let tour = 2; tour <= 10; tour++) {
    distance = distance + 400;
}

console.log(`Distance totale : ${distance} mètres`);