"use strict";

//tableau d'objets slide 40
const persons = [
  { nom: "nom-1", prenom: "prenom-1", points: 5 },
  { nom: "nom-2", prenom: "prenom-2", points: 10 },
  { nom: "nom-3", prenom: "prenom-3", points: 15 },
];

//portee d'une var slide 50/51
let lignes = 0;
let total_points = 0;

function doInsert(nom, prenom, points) {
  //operateurs 41
  total_points += points;
  lignes++;
  doInsertRowTable(lignes, nom, prenom, points); //appel de la fonction slide 45
  update_Summary();
}

function init() {
  //boucle slide 44
  for (const person of persons) {
    doInsert(person.nom, person.prenom, person.points);
  }
}

//les fonctions vu en cours (slide 45/49)
function doInsertRowTable(num, nom, prenom, points) {
  // Manipulation du DOM (slide 62/84)
  const table = document.getElementById("table");
  const row = document.createElement("tr");

  // methode vu en slide 107
  row.setAttribute("class", "table_row");

  // creer des elements vu en curs (slide 104)
  const col1 = document.createElement("td");
  const col2 = document.createElement("td");
  const col3 = document.createElement("td");
  const col4 = document.createElement("td");
  const col5 = document.createElement("td");

  // Remplir les colonnes vu en slide 91
  col1.innerText = num;
  col2.innerText = nom;
  col3.innerText = prenom;
  col4.innerText = points;

  const input = document.createElement("input");
  input.setAttribute("type", "checkbox"); // methode vu en slide 107
  col5.appendChild(input); // appendChild() vu en slide 103

  // methodes vu en slide 107
  col1.setAttribute("class", "col_number");
  col2.setAttribute("class", "col_text");
  col3.setAttribute("class", "col_text");
  col4.setAttribute("class", "col_number");
  col5.setAttribute("class", "col_ohkbox");

  // appendChild() vu en slide 103
  row.appendChild(col1);
  row.appendChild(col2);
  row.appendChild(col3);
  row.appendChild(col4);
  row.appendChild(col5);

  table.appendChild(row);
}

window.onload = init; //BOM depuis slide 113

function consoleTable() {
  const table = document.getElementById("table");
  // conditions slide 42
  if (!table) {
    console.warn("tableau introuvable");
    return;
  }

  const rows = table.getElementsByTagName("tr");
  const data = []; //les tableaux slide 38
  for (let i = 1; i < rows.length; i++) {
    const cells = rows[i].getElementsByTagName("td");
    data.push({
      //methode vu en slide 38
      numero: cells[0]?.innerText ?? "",
      nom: cells[1]?.innerText ?? "",
      prenom: cells[2]?.innerText ?? "",
      points: Number(cells[3]?.innerText) || 0,
    });
  }

  console.log(data); //slide 38
}

function update_Summary() {
  const element_lignes = document.getElementById("p1");
  const element_points = document.getElementById("p3");

  if (element_lignes) {
    element_lignes.innerText = `${lignes} ligne(s)`;
  } else {
    console.warn("Élément #p1 introuvable");
  }

  if (element_points) {
    element_points.innerText = `Total point(s)= ${total_points}`;
  } else {
    console.warn("Élément #p3 introuvable");
  }
}

function doNewData() {
  const elt_nom = document.getElementById("form_nom");
  const elt_prenom = document.getElementById("form_prenom");
  const elt_points = document.getElementById("form_points");

  const nom = elt_nom.value.trim();
  const prenom = elt_prenom.value.trim();
  const points = parseInt(elt_points.value) || 0;

  //ajouter des donnees au tableau vu en slide 38
  persons.push({ nom, prenom, points });
  elt_nom.value = "";
  elt_prenom.value = "";
  elt_points.value = "";

  if (nom === "" || prenom === "" || Number.isNaN(points) === true) {
    //BOM vu en slide 116
    window.alert("Veuillez remplir tous les champs correctement.");
  } else {
    doInsert(nom, prenom, points);
  }
}

update_Summary();

function deleteRow() {
  if (typeof lignes === "undefined" || lignes === 0) {
    window.alert("Aucune ligne à supprimer.");
    return;
  }

  const table = document.getElementById("table");
  if (!table) {
    console.warn("table introuvable");
    return;
  }
  // selecteur css vu en slide 76/77/78
  const checkedBoxes = table.querySelectorAll(
    ".col_ohkbox input[type='checkbox']:checked"
  );

  if (!checkedBoxes || checkedBoxes.length === 0) {
    window.alert("Sélectionnez au moins une ligne !");
    return;
  }

  if (
    !window.confirm("Confirmez-vous la suppression des lignes sélectionnées ?")
  ) {
    return;
  }
  // boucle forEach vu en slide 44
  checkedBoxes.forEach((cb) => {
    const row = cb.closest("tr");
    if (!row) return;
    //les tableaux slide 38
    const numeroCell = row.cells[0]?.innerText ?? "";
    const nomCell = row.cells[1]?.innerText ?? "";
    const prenomCell = row.cells[2]?.innerText ?? "";
    const pointsCell = parseInt(row.cells[3]?.innerText) || 0;

    total_points =
      (typeof total_points === "number" ? total_points : 0) - pointsCell;
    if (total_points < 0) total_points = 0;

    row.remove();

    const idx = persons.findIndex(
      (p) =>
        p.nom === nomCell &&
        p.prenom === prenomCell &&
        Number(p.points) === pointsCell
    );
    if (idx !== -1) {
      persons.splice(idx, 1);
    }

    lignes = Math.max(0, typeof lignes === "number" ? lignes - 1 : 0);
  });

  update_Summary();
  window.alert("Suppression effectuée.");
}
/*Que remarquez-vous ?

Après suppression + vérification via "Console Tableau", les lignes ont bien disparu du DOM et du tableau persons en mémoire.
Après actualisation de la page, toutes les lignes supprimées réapparaissent (données reviennent à l'état initial).

comment l’expliqueriez-vous ?
Les suppressions sont faites seulement en mémoire (DOM + variables JS). Le rechargement de la page réexécute le script initial qui remet le tableau persons d'origine. Rien n'est persistant entre les rechargements tant que on n'enregistre pas les changements (ex. localStorage ou serveur).
 */
