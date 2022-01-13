// Avant de manipuler les elts HTML, nous allons
// écrire dans la console du navigateur
// Les méthodes debug, log, info, warn et error sont identiques
// Seule la couleur du message change dnas la console
console.log("un message ordinaire");
console.warn("Un message d'avertissement");

// Récupère tous les titres h2 du doc HTML
let titres = document.getElementsByTagName("h2");

console.log(typeof titres); // Affiche object

// Pour chaque titre
for (let i = 0; i < titres.length; i++) {
   // Affiche son texte
   console.log(titres[i].textContent);

   // Lui affecte une classe de style nommée "souligne"
   titres[i].classList.add("souligne");
}

/* Les types de données du JS */
let x;
console.log("x : " + typeof x); // Affiche : x : undefined

x = 456.78;
console.log(x + " : " + typeof x); // Affiche : 456.78 : number

x = new Date();
console.log(x + " : " + typeof x); // Affiche la date et : object

x = "123";
console.log(x + " : " + typeof x); // Affiche : 123 : string

x = "123" + 456;
console.log(x + " : " + typeof x); // Affiche : 123456 : string

x = true;
console.log(x + " : " + typeof x); // Affiche : true : boolean

x = ["banane", "poire", "pomme"];  // Tableau
console.log(x + " : " + typeof x); // Affiche : banane,poire,pomme : object

x = { id: 456, nom: "Durand" };    // Objet
console.log(x + " : " + typeof x); // Affiche : [object Object] : object

x = function (x) { return x * x; };  // Fonction
console.log(x + " : " + typeof x); // Affiche le code de la fonction et : function

x = Symbol();
console.log("x : " + typeof x); // Affiche x : symbol

x = new Date();
console.log("x : " + typeof x); // Affiche x : symbol

/* Caractères spéciaux */
let s1 = "Bonjour\nJe m’appelle \"Zorro\" \u2694";
console.log(s1);

/* Comparaison de valeurs */
let a = 1;
let b = true;
let c = "1";

console.log(a == b);    // Affiche true
console.log(a === b);   // Affiche false
console.log(a == c);    // Affiche true
console.log(a === c);   // Affiche false

/* Chaînes interpolées (gabarits) */
let num = 60;
let dpt = "Oise";
let region = "Hauts de France";
let s2 = `Département ${num} :
Nom : ${dpt}
Région: ${region}`;
console.log(s2);

/* Fonctions */
function Majuscules(mot) {
   if (typeof mot === "string")
      mot = mot.toUpperCase();
   else
      mot.texte = mot.texte.toUpperCase();
}

/* Passage par valeur et par référence */
let s3 = "javascript";  // type string
Majuscules(s3);
console.log(s3);  // Affiche : javascript

let s4 = { texte: "javascript" };   // type object
Majuscules(s4);
console.log(s4.texte);  // Affiche : JAVASCRIPT

/* Simulation d'énumération */
const Feux = { Vert: 0, Orange: 1, Rouge: 2 };
let feu = Feux.Rouge;
console.log(feu); // Affiche : 2
console.log(typeof feu);

/* Messages popup */
let mot = prompt("Saisissez un mot");
if (mot !== null)
   alert(`"${mot}" comporte ${mot.length} caractères`);
