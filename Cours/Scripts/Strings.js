// Doc MDN sur string : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Objets_globaux/String
//=========================================================================
// Script à exécuter dans l'ardoise Javascript

//=========================================================================
// Créer une chaîne

let s1 = "Je suis une chaîne";
s1 += " de caractères";
s1 = s1.concat("\n", "construite", " de différentes façons ");
console.log(s1);
/*
Je suis une chaîne de caractères
construite de différentes façons 
*/

// Formater une chaîne
let s2 = `s1 contient ${s1.length} caractères,
puis ${s1.trim().length} après appel de trim`; // gabarit
console.log(s2);
/*
s1 contient 66 caractères,
puis 65 après appel de trim
*/

console.log(s2.toUpperCase());
/*
S1 CONTIENT 65 CARACTÈRES,
PUIS 65 APRÈS APPEL DE TRIM
*/

console.log("5".padStart(3, "0")); // Insère des 0 à gauche pour obtenir une chaîne de 3 caractères
/*
005
*/
// Il y a aussi padEnd

//=========================================================================
// Découper ou modifier une chaîne

/* IMPORTANT
 * Toutes les fonctions qui suivent renvoient une nouvelle chaîne
 * sans modifier la chaîne d'origine */

console.log(s1.replace("\n", " ")); // remplace une sous-chaîne par une autre
/*
Je suis une chaîne de caractères construite de différentes façons
*/

console.log(s1.slice(3)); // renvoie la fin de la chaîne à partir du caractère N°3
/*
suis une chaîne de caractères
construite de différentes façons 
*/

console.log(s1.slice(-7));  // Idem précédemment en partant de la fin
/*
façons 
*/

console.log(s1.substr(3, 4)); // récupère 4 caractères à partir du N°3
/*
suis
*/

console.log(s1.split(" "));   // Sépare la chaîne selon le(s) caractère(s) spécifié(s)
                 // et renvoie un tableau de sous-chaînes
/*
Je,suis,une,chaîne,de,caractères
construite,de,différentes,façons,
*/

console.log(s1.split(/\s+/)); // idem en utilisant une expression régulière
/*
Je,suis,une,chaîne,de,caractères,construite,de,différentes,façons,
*/


//=========================================================================
//Rechercher dans une chaîne

console.log(s1.charAt(3)); // Caractère à la position N°3
/*
s
*/

console.log(s1.includes("de"));  // Renvoie vrai si la chaîne contient la sous-chaîne spécifiée
/*
true
*/

console.log(s1.indexOf("de")); // Renvoie la première position de la sous-chaîne dans la chaîne
/*
19
*/

console.log(s1.lastIndexOf("de")); // Renvoie la dernière position de la sous-chaîne dans la chaîne
/*
44
*/

console.log(s1.search(/\s+/)); // Idem indexOf avec une expression régulière
/*
2
*/

console.log(s1.match(/(de)/g)); // Renvoie les correspondances de l'expression régulière spécifiée
/*
de,de
*/
