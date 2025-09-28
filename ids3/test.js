//exercice 2
const sommefleche = (a,b) => { return a + b;};
console.log(sommefleche(5,3));
const sommeimplicite = (a,b) => a + b;
console.log("sommeimplicite(5,3):", sommeimplicite(5,3));
//exercice 3
const user = { name: "noor", age: 10, city: "tunis" };
console.log("user init:", user);
const { name, age } = user;
console.log("name:", name);
console.log("age:", age);
//exercice 4
const tab1 = [1, 2, 3];
const tab2 = [4, 5, 6];
const tab3 = [...tab1, ...tab2];
console.log("tab3", tab3);
const tab4 = [0, ...tab1, ...tab2, 7,5469844,'m'];
console.log("\nsupplementaire:");
console.log("tab4:", tab4);
//exercice 5
const livre = {
    titre: "dqdq",
    auteur: "mehdi",
    annee: 2004,
    getInfo() {
        return `${this.titre} - ${this.auteur} - ${this.annee}`;
    }
};
console.log(livre.getInfo());
//exercice 6
class Etudiant {
    constructor(nom, note) {
        this.nom = nom;
        this.note = note;
    }
    
    getMention() {
        if (this.note >= 16) return "tres bien";
        if (this.note >= 14) return "bien";
        if (this.note >= 10) return "pasable";
        return "echec";
    }
}
const et1 = new Etudiant("lou", 18);
const et2 = new Etudiant("fadhel", 13);
const et3 = new Etudiant("7ama", 9);
console.log(et1.getMention())
console.log(et2.getMention())
console.log(et3.getMention())
//exercice7
const notes = [12, 5, 17, 9, 20];
const moyenne = notes.reduce((accumulateur, noteCourante, index, tableau) => {
    const somme = accumulateur + noteCourante;
    if (index === tableau.length - 1) {
        return somme / tableau.length;
    }
    return somme;
}, 0);
console.log( moyenne.toFixed(2));
const notest = [...notes].sort((a, b) => b - a);
console.log("\n tri");
console.log(`${notest}`);
const notesValides = notes.filter(note => note >= 10);
console.log("\n 10");
console.log(`${notesValides}`);
