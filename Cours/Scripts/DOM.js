/* Fonctions de sélection */

// Récupère le formulaire d'id form1
const form = document.getElementById("form1");

// Récupère tous les éléments input de ce formulaire
const inputs = form.getElementsByTagName("input");

// Pour chaque elt imput
for (const inp of inputs) {
   // Affiche son type
   console.log(inp.getAttribute("type"));
   // Equivalent à 
   // console.log(inp.getAttributeNode("type").textContent);
}

// Récupère tous les éléments input de type texte du formulaire d'id form1
const inputs2 = document.querySelectorAll("#form1 input[type='text']");
for (const inp of inputs2) {
      // on récupère le texte de l'elt qui le précède (label)
      const txt = inp.previousElementSibling.textContent;
      // On ajoute un texte de remplacement identique au label
      inp.setAttribute("placeholder", txt);
}