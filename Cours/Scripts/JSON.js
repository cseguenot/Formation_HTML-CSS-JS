function Pays(code, nom, population) {
   this.Code = code;
   this.Nom = nom;
   this.Population = population;
}

var ar = new Array();
ar.push(new Pays("AU", "Autriche", 8.8));
ar.push(new Pays("BE", "Belgique", 11.4));
ar.push(new Pays("BG", "Bulgarie", 7.0));
ar.push(new Pays("CY", "Chypre", 1.2));
ar.push(new Pays("CZ", "République tchèque", 10.7));
ar.push(new Pays("DK", "Danemark", 5.8));
ar.push(new Pays("EE", "Estonie", 1.3));
ar.push(new Pays("FI", "Finlande", 5.5));
ar.push(new Pays("FR", "France", 67,0));
ar.push(new Pays("HR", "Croatie", 4, 1));


// Sérialisation 
function transfo(k, v) {
   if (k === "Population")
      return v * 1e6;
   else
      return v;
}

var s = JSON.stringify(ar);
console.log(s);

// Désérialisation
var res = JSON.parse(s, transfo);
console.log(res.length);
console.log(res[0]);
