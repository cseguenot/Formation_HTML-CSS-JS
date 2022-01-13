//======================================================
// Syntaxes jquery et leurs équivalentes en JS pur

// ----------- Sélectionner / parcourir ---------------

const divs = $("div");
const divs = document.querySelectorAll("div");

const parent = $("#about").parent();
const parent = document.getElementById("about").parentNode;

if ($('#wrap').is(':empty')) { }
if (!document.getElementById('wrap').hasChildNodes()) { }

const nextElement = $("#wrap").next();
const nextElement = document.getElementById("wrap").nextSibling;

// ----------- Affecter un attribut ---------------

$("img").filter(":first").attr("alt", "My image");
document.querySelector("img").setAttribute("alt", "My image");

// ----------- Affecter une classe ----------------

newDiv.addClass("foo");
newDiv.classList.add("foo");

newDiv.toggleClass("foo");
newDiv.classList.toggle("foo");

// ----------- Ajouter / supprimer des éléments --------------

const newDiv = $("<div/>");
const newDiv = document.createElement("div");

$("body").append($("<p/>"));
document.body.appendChild(document.createElement("p"));

const clonedElement = $("#about").clone();
const clonedElement = document.getElementById("about").cloneNode(true);

$("#wrap").empty();
const wrap = document.getElementById("wrap");
while (wrap.firstChild) wrap.removeChild(wrap.firstChild);

// ----------- Brancher un gestionnaire d'évènements -------------

$(document).ready(function () { // Traitement...
});
document.addEventListener("DOMContentLoaded", function () { // Traitement...
});

$('a').click(function () { // Traitement...
});
[].forEach.call(document.querySelectorAll('a'), function (el) {
   el.addEventListener('click', function () { // Traitement...
   });
});

function TestSelection() {
   // Sélection de tous les éléments div
   const divs = document.querySelectorAll("div");
   //const divs = $("div");

   // Sélection de tous les élements ayant la classe classe1
   const elts = document.getElementsByClassName(".bg1");
   //const elts = $(".bg1");

   // Sélection de l'élement d'ID "mydiv"
   const divNom = document.getElementById("divNom");
   //const divNom = $("#divNom");
   const tab = document.getElementById("tab1");


   // Sélection des éléments ayant un attribut particulier
   const paragWithTitle = document.querySelectorAll("p[title]");
   //const paragWithTitle = $("p[title]");

   // Sélection des éléments ayant une valeur d'attribut particulière
   const dateInputs = document.querySelectorAll("input[type='date']");
   //const dateInputs = $("input[type='date']");

   // Sélection complexe
   const eltsDivers = $("div label, span.classe1"); // label à l'intérieur d'une div + span de classe classe1
   const inputsAfterLabels = $("label + input"); // input qui suivent immédiatement un label

   // ajoute (si absente) ou enlève (si présente) la classe bg1 sur le 1er tableau de la page
   $("table").first().toggleClass("bg1");
   $("table").first().toggleClass("bg1");
}

//====================================================================
// -------------------- Exemples de requêtes XHR ---------------------
// issus de cette page : https://www.airpair.com/js/jquery-ajax-post-tutorial

/* ATTENTION !!!
 * Avant jquery 1.5, on utilisait les callback success, error et complete 
 * Elles sont maintenant remplacées par des promesses done, fail et always.
 * Les anciennes méthodes ont été retirées dans la version 3.0
 */

// Exemples d'ancienne syntaxe

// requête POST avec passage des données dans l'url
$.ajax({
   url: "api/moapi",
   dataType: 'text', // type de données attendu en réponse
   type: 'post',
   contentType: 'application/x-www-form-urlencoded',
   data: $(this).serialize(),
   success: function (data, textStatus, jQxhr) {
      $('#response pre').html(data);
   },
   error: function (jqXhr, textStatus, errorThrown) {
      console.log(errorThrown);
   }
});

/* NB/ jquery peut aussi déterminer tout seul le type de la réponse
 * si on ne spécifie pas dataType  */

// requête POST avec passage des données dans le corps en json
$.ajax({
   url: "api/moapi",
   dataType: 'json', // Type de données attendu en réponse
   type: 'post',
   contentType: 'application/json',
   data: JSON.stringify(data),
   processData: false,
   success: function (data, textStatus, jQxhr) {
      $('#response pre').html(JSON.stringify(data));
   },
   error: function (jqXhr, textStatus, errorThrown) {
      console.log(errorThrown);
   }
});

// Exemple avec la nouvelle syntaxe utilisant les promesses

/* Un truc reste vraiment pas clair avec cette syntaxe :
 * Le traitement en cas de succès peut être spécifié en 3ème paramètre
 * Pourquoi, étant donné qu'il y a une promesse done ?
 * Quand faut-il utiliser l'une ou l'autre ?
 * ça vaudrait le coup de poser la question sur Stack overflow
*/
$.post("api/moapi", $(this).serialize())
   .done(function (data) {
      console.log("données envoyées" + data);
   },
      'text' // type de données attendu
   )
   .fail(function (jqXhr, textStatus, errorThrown) {
      console.log(errorThrown);
   });

// Avec traitement spécifié en 3ème paramètre...
$.post("api/monapi", JSON.stringify(data),
   function (data, textStatus, jQxhr) {
      // traitement de la réponse
   },
   'application/json' // type de données attendu
).fail(function (jqXhr, textStatus, errorThrown) {
   console.log(errorThrown);
});
