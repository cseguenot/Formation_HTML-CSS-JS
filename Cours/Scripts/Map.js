// MAP représente un dictionnaire trié dans l'ordre d'ajout de ses items
// Les clés peuvent être de n'importe quel type

//========================================================
// Création

let pays = new Map();
pays.set("AU", "Autriche");
pays.set("BE", "Belgique");
pays.set("BG", "Bulgarie");
pays.set("CY", "Chypre");
pays.set("CZ", "République tchèque");
pays.set("DK", "Danemark");
pays.set("EE", "Estonie");
pays.set("FI", "Finlande");
pays.set("FR", "France");
pays.set("HR", "Croatie");

console.log(pays.size);  // 10

// Si on définit un nouvel item avec une clé déjà existante
// il remplace l'item précédent
pays.set("CZ", "Tchéquie");

//========================================================
// Recherche d'items

// Obtient un item d'après sa clé
console.log(pays.get("CZ"));

// Détermine si le dico contient une clé ayant la valeur donnée
console.log(pays.has("EE"));

//========================================================
// Parcourt

// Parcourt et affiche les items de la collection
// Chaque item est un tableau [clé, valeur]
for (item of pays) {
 console.log(item[0] + " : " + item[1]);
}

// Parcourt et affiche les clés uniquement
for (let code of pays.keys()) {
  console.log(code);
}

// Parcourt et affiche les valeurs uniquement
for (let nom of pays.values()) {
  console.log(nom);
}

// Parcourt de dico avec la fonction forEach() pour exécuter
// une fonction sur chaque item (attention à l'ordre des paramètres)
pays.forEach(function(v, k, m) {
  m.set(k, m.get(k).toUpperCase());
});

//...ou bien, avec une fonction fléchée :
pays.forEach((v, k, m) => m.set(k, m.get(k).toUpperCase()));

// Obtient un tableau des clés ou valeurs
// (utile par ex pour trier selon les valeurs ou avec 
// une fonction de comparaison particulière)
var ar = Array.from(pays.values());
ar.sort();  // Trie les valeur apr ordre alphabétique
for (let i = 0; i < ar.length; i++) {
  console.log(ar[i]);
}

//========================================================
// Suppression d'items

pays.delete("HR");  // Supprime un item d'après sa clé
pays.clear(); // Vide la collection