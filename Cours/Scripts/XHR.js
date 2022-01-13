/* -----------------------------------------------------*/
/* Requête avec l'ancienne méthode (onreadystatechange) */

const req = new XMLHttpRequest();

// Branchement d'un gestionnaire de changement d'état
req.onreadystatechange = onReadyStateChange; 

// Spécifie la méthode http et l'url de l'action à exécuter côté serveur
req.open('GET', 'http://monappli/action', true);

// Envoi de la requête
req.send(null);

// Gestionnaire d'évènement pour le changement d'état
function onReadyStateChange (event) {
   if (this.readyState === XMLHttpRequest.DONE) {
      if (this.status === 200) {
         console.log("Réponse reçue: %s", this.responseText);
      } else {
         console.log("Status de la réponse: %d (%s)", this.status, this.statusText);
      }
   }
}

/* -------------------------------------------------------------------------*/
/* Requête GET minimaliste avec la nouvelle méthode (abonnement à l'evt onload) */

const req1 = new XMLHttpRequest();
req1.onload = onLoad; // traitement à effectuer à la réception d’une réponse

req1.open('GET', 'http://monappli/action', true);
req1.send(null);

function onLoad(event) {
   // Traitement de la réponse...
}

/* ---------------------------------------------------------------------------*/
/* Requête + complète avec la nouvelle méthode (abonnement à différents evts) */

// cf. http://next.plnkr.co/edit/ycQbBr0vr7ceUP2p6PHy?p=preview&preview pour un essai interactif

const req2 = new XMLHttpRequest();
req2.onprogress = onProgress; // A intervalles réguliers pendant la réception d'une réponse
req2.onerror = onError;    // Lors d'une erreur réseau
req2.onload = onSuccess;   // A la réception d'une réponse
req2.onloadend = onEnd;    // A la fin de la requête

req2.open('GET', 'http://monappli/action', true);
req2.send(null);

function onProgress(event) {
   // Si la quantité de données à recevoir est connue
   if (event.lengthComputable) {
      // On affiche le pourcentage de progression 
      var percentComplete = event.loaded / event.total * 100;
      console.log("Téléchargement: %d%%", percentComplete);
   }
}

function onError(event) {
   console.error("Erreur réseau lors de l'envoi de la requête GET");
}

function onSuccess(event) {
   if (this.status === 200) {
      // Traitement des données reçues...
   } else {
      // Affichage du satut et de sa description
      console.log(`Réponse à la requête GET : ${this.status}, ${this.statusText}`);
   }
}

function onEnd(event) {
   console.log("Le transfert est terminé");
}
