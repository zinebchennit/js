"use strict";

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
