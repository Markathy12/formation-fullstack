let noteQuiz = "2.75";
const noteExercice = 4.5;
const noteProjet = 8.5;

noteQuiz = Number(noteQuiz);

const total = noteQuiz + noteExercice + noteProjet;
console.log(`La somme des notes est : ${total}`);

const estValide = total >= 14;
console.log(`Votre note est de ${total}/20 et votre module est validé : ${estValide}`);

console.log(` ${typeof noteQuiz} ${typeof total} ${typeof estValide}`);