const notes = [12, 17, 9, 14, 15.5];

for (const note of notes) {
    if (note >= 14) {
        console.log(`${note}/20 : validé`);
    } else {
        console.log(`${note}/20 : à retravailler`);
    }
    
}