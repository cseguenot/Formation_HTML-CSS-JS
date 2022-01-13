// Doc MDN sur Date : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Objets_globaux/Date
//=========================================================================
// Script à exécuter dans l'ardoise Javascript

//=====================================================================
// Créer une date

// Récupérer la date et l'heure courantes
let d1 = new Date();

// Créer une date à partir de ses composantes
let noel = new Date(2019, 11, 25);
// /!\ le mois va de 0 à 11 !
// Si l'heure n'est pas précisée, elles sera à 00:00:00

// Créer une date à partir d'une chaîne :

// Par défaut la chaîne est interprétée comme une date en temps universel UTC
noel = new Date("2019-12-25"); // Date à 00:00:00 UTC
// équivaut à : 
noel = new Date("2019-12-25T00:00:00.000Z"); // (avec un Z à la fin)

// Si on veut spécifier la valeur en temps local
let d2 = new Date("2019-12-25T00:00:00.000") // (sans Z à la fin)

//====================================================================
// Afficher une date sous divers formats

d1.toLocaleString(); // date et heure au format local
/*
07/10/2019 à 15:54:43
*/

d1.toLocaleDateString(); // date au format local
/*
07/10/2019
*/

d1.toLocaleTimeString(); //heure au format local
/*
15:54:43
*/

d1.toISOString(); // date et heure au format ISO UTC (temps universel coordonné)
/*
2019-10-07T13.54.43.602Z
*/
// Dans cet exemple, il est en fait 15:54.43 en heure locale française d'été

//=====================================================================
// Décomposer une date

// Obtenir les valeurs numériques de l'année, du mois et du jour
noel.getUTCFullYear();  // 2019
noel.getUTCMonth();     // 11 (= décembre)
noel.getUTCDate();      // 25
noel.getUTCDay();       // 3 (= mercredi, car 0 = dimanche)

// Il y a aussi des fonctions pour les heures, minutes, secondes et millisecondes

// Modifier les composantes d'une date
noel.setUTCFullYear(2020);
noel.setUTCMonth(11);
noel.setUTCDate(25);

// ... même principe pour les heures, minutes, secondes et millisecondes

// ex : mettre l'heure à 0:00:00.000 sur une date
d1.setUTCHours(0, 0, 0, 0);

// Il y a les mêmes fonctions sans "UTC" pour travailler avec la 
// représentation locale de la date (attention à ne pas mélanger les 2)

//=====================================================================
// Calculs

noel.valueOf();   //nombre de millisecondes depuis le 01/01/1970
/*
1577232000000
*/

// On peut utiliser cette représentation numérique pour ajouter facilement des jours à une date
const msParJour = 86.4e6; //nombre de millisecondes dans une journée
let nouvelAn = new Date(noel.valueOf() + 7 * msParJour); // 7 jours après Noël (jour de l'an)
nouvelAn.toISOString();
/*
2020-01-01T00:00:00.000Z
*/

/* TRES IMPORTANT
 * Les calculs et le stockage des dates dans une BDD ou un fichier doivent être faits
 * en temps UTC si on veut que l'appli fonctionne à n'importe quel endroit du monde,
 * tout en permettant un affichage des dates en temps local
 */

//=====================================================================
// Sérialisation

d1.toJSON();   // Sérialise une date en JSON
/*
2019-10-07T13.54.43.602Z
*/
/* Remarques :
 * - L'application qui exploite ce flux doit bien gérer cette date 
 * comme une date exprimée en temps UTC et non en temps local.
 * - Si la date n'est pas valide, toJSON renvoie null alors que toISOString lève une exception
 */

// La valeur affectée à un élément <input type="date"> doit être au format "yyyy-mm-dd"
// Pour sérialiser une date dans ce format en temps UTC, utiliser simplement :
d1.toISOString().slice(0, 10);

/* Mais on souhaite généralement afficher la date en temps local.
 * Dans certains cas, elle doit donc être décalée de 1j par rapport au temps UTC
 * Par exemple : "2019-08-31T22:00:00.000Z" = "2019-09-01T00:00:00.000" en France
 * Pour cela, créer la fonction suivante :
 */
Date.prototype.toLocalStandardFormat = function () {
   return new Date(this.valueOf() - this.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
};

/* Explications : on construit une date à l'heure décalée pour pouvoir utiliser toISOString
 * tout en gérant bien le changement de jour (comme toLocaleString)
 * getTimezoneOffset obtient le décalage horaire en minutes par rapport au temps UTC
 * On convertit cette valeur en millisecondes en multipliant par 60000
 */

new Date("2019-08-31T22:00:00.000Z").toLocalStandardFormat()
/*
2019-09-01
*/

//=====================================================================
// Desérialisation

/* La méthode JSON.parse ne crée par défaut pas d'objet Date à partir des représentations
 * sérialisées de dates. Il faut donc faire la conversion soi-même
 * Voici un exemple d'analyse d'un flux json (rep) qui se base sur le nom des champs
 * pour traiter uniquement ceux qui représentent des dates.
 * Il suppose que tous les noms de champs de dates commencent par "date"
 */

let ar = JSON.parse(rep, (key, value) => {
   let res = value;
   if (key.substr(0,4) === "date") res = new Date(value);

   return res;
});

// Pour transformer la valeur d'un champ <input type="date"> en date, on peut utiliser
// le code suivant pour que la chaîne soit bien interprétée comme une date en temps local
const heures = "T00:00:00.000";
let dateCreation = new Date(document.getElementById("dateCreation").value + heures);
