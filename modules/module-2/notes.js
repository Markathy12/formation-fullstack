let noteQuiz = "2.75";
const noteExercice = 4.5;
const noteProjet = 8.5;

noteQuiz = Number(noteQuiz);

const total = noteQuiz + noteExercice + noteProjet;
console.log(`La somme des notes est : ${total}`);

const estValide = total >= 14;
console.log(`Votre note est de ${total}/20 et votre module est validé : ${estValide}`);

console.log(` ${typeof noteQuiz} ${typeof total} ${typeof estValide}`);

if (estValide) {
    console.log("Félicitations, vous avez validé le module !");
} else {
    console.log("Désolé, vous n'avez pas validé le module.");
}

if (total >= 14) {
    console.log("Excellent travail !");
} else if (total >= 16) {
    console.log("Bon travail !");
} else {
    console.log("Vous devez travailler encore.");
}