// Créer un objet
let perso1 = {}; 
// ou bien (peu utilisé) : perso1 = new Object();

// Déclarer et initialiser ses propriétés
perso1.Nom = "Potter";
perso1.Prénom = "Harry";
perso1.Sexe = "M";
perso1.DateNais = new Date("1980-07-31");

/* On peut créer l'objet et ses propriétés en une seule instruction */
let perso2 = {
   Nom: "Granger",
   Prenom: "Hermione",
   Sexe: "F",
   DateNais: new Date("1979-09-19")
};

// Propriétés de type objet
perso1.BaguetteMagique = { Bois: "Houx", Coeur:"Plume de phénix" };
perso1.Sorts = ["Accio", "Crache limace", "Endoloris", "Nox"];

// Méthode de l'objet
perso1.jeterSort = function (n) {
   return this.Sorts[n];   // thsi permet d'accéder à l'objet courant
};

// Autre syntaxe d'accès à une propriété
let nom = perso1["Nom"];

