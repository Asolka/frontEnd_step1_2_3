//Variables contenant les listes json
//Liste priorités
let priorityList = [
  { idPriorite: 1, priorite: "Urgente" },
  { idPriorite: 2, priorite: "Importante" },
  { idPriorite: 3, priorite: "Normale" },
  { idPriorite: 4, priorite: "Faible" },
  { idPriorite: 5, priorite: "Optionnelle" },
];

//Liste catégories
let categoryList = [
  { idCategorie: 1, categorie: "Etudes" },
  { idCategorie: 2, categorie: "Maison" },
  { idCategorie: 3, categorie: "Courses" },
  { idCategorie: 4, categorie: "Santé" },
  { idCategorie: 5, categorie: "Perso" },
];

//Liste statuts
let statusList = [
  { idStatut: 1, statut: "Terminé" },
  { idStatut: 2, statut: "En cours" },
  { idStatut: 3, statut: "En pause" },
  { idStatut: 4, statut: "Annulée" },
  { idStatut: 5, statut: "Pas commencée" },
];

//Liste récurrences
let recurrenceList = [
  { idRecurrence: 1, recurrence: "Aucune" },
  { idRecurrence: 2, recurrence: "Quotidienne" },
  { idRecurrence: 3, recurrence: "Hebdomadaire" },
  { idRecurrence: 4, recurrence: "Mensuelle" },
  { idRecurrence: 5, recurrence: "Annuelle" },
];

//On récupère les tâches enregistrées dans le localStorage
let taskList = [];
let tachesString = localStorage.getItem("taskList");
if (tachesString) {
  taskList = JSON.parse(tachesString);
}

//On ajoute 5 tâches d'exemple une seule fois pour remplir le tableau
if (!localStorage.getItem("exemplesCharges")) {
  let prochainId = taskList.length > 0 ? Math.max(...taskList.map((t) => t.idTache)) + 1 : 1;
  let tachesExemple = [
    {
      idTache: prochainId,
      titreTache: "Rendre le projet Todolist",
      descriptionTache: "Finaliser le HTML, CSS et JavaScript de l'étape 3",
      dateCreation: "2026-12-01",
      dateLimite: "2026-12-15",
      idPriorite: 1,
      idCategorie: 1,
      idStatut: 2,
      idRecurrence: 1,
    },
    {
      idTache: prochainId + 1,
      titreTache: "Faire les courses de la semaine",
      descriptionTache: "Lait, oeufs, pain, fruits et légumes",
      dateCreation: "2026-12-08",
      dateLimite: "2026-12-13",
      idPriorite: 2,
      idCategorie: 3,
      idStatut: 5,
      idRecurrence: 3,
    },
    {
      idTache: prochainId + 2,
      titreTache: "Rendez-vous chez le dentiste",
      descriptionTache: "Contrôle annuel",
      dateCreation: "2026-12-05",
      dateLimite: "2026-12-20",
      idPriorite: 3,
      idCategorie: 4,
      idStatut: 3,
      idRecurrence: 5,
    },
    {
      idTache: prochainId + 3,
      titreTache: "Ranger le bureau",
      descriptionTache: "Trier les cours et nettoyer l'écran",
      dateCreation: "2026-12-10",
      dateLimite: "2026-12-18",
      idPriorite: 4,
      idCategorie: 2,
      idStatut: 5,
      idRecurrence: 4,
    },
    {
      idTache: prochainId + 4,
      titreTache: "Réviser le partiel de web",
      descriptionTache: "Relire les chapitres DOM et localStorage",
      dateCreation: "2026-12-02",
      dateLimite: "2026-12-11",
      idPriorite: 2,
      idCategorie: 1,
      idStatut: 1,
      idRecurrence: 1,
    },
  ];

  tachesExemple.forEach(function (tache) {
    taskList.push(tache);
  });
  localStorage.setItem("taskList", JSON.stringify(taskList));
  localStorage.setItem("exemplesCharges", "true");
}

console.log("Tâches récupérées :", taskList);

//Variables pour retenir la colonne et le sens du tri
let colonneTri = "";
let ordreTri = "asc";

//On attend que toute la page soit chargée avant d'écrire dans le tableau
document.onreadystatechange = function () {
  if (document.readyState === "complete") {
    afficherTaches();
  }
};

//Fonction appelée quand on clique sur le titre d'une colonne pour trier
function trierPar(colonne) {
  //Si on clique sur la même colonne, on inverse l'ordre
  if (colonneTri === colonne) {
    ordreTri = ordreTri === "asc" ? "desc" : "asc";
  } else {
    colonneTri = colonne;
    ordreTri = "asc";
  }

  //On efface les anciennes flèches puis on affiche celle de la colonne active
  let fleches = document.querySelectorAll(".fleche-tri");
  fleches.forEach(function (span) {
    span.textContent = "";
  });
  let flecheActive = document.getElementById("tri-" + colonne);
  if (flecheActive) {
    flecheActive.textContent = ordreTri === "asc" ? "▲" : "▼";
  }

  afficherTaches();
}

//Fonctions pour récupérer le texte correspondant à un id (utilisées pour le tri)
function getLibelleCategorie(id) {
  let obj = categoryList.find((e) => e.idCategorie == id);
  return obj ? obj.categorie : "";
}

function getLibelleStatut(id) {
  let obj = statusList.find((e) => e.idStatut == id);
  return obj ? obj.statut : "";
}

function getLibelleRecurrence(id) {
  let obj = recurrenceList.find((e) => e.idRecurrence == id);
  return obj ? obj.recurrence : "";
}

//Remplit le corps du tableau avec les tâches
function afficherTaches() {
  let tbody = document.getElementById("listeTaches");
  tbody.innerHTML = "";

  //Par défaut on cache les tâches terminées (idStatut == 1), sauf si la case est cochée
  let voirTerminees = document.getElementById("voirTerminees").checked;

  let tachesAffichees = taskList.filter(function (tache) {
    if (voirTerminees) {
      return tache.idStatut == 1;
    } else {
      return tache.idStatut != 1;
    }
  });

  //Si une colonne de tri est active, on trie la liste avant l'affichage
  if (colonneTri !== "") {
    tachesAffichees.sort(function (a, b) {
      let resultat = 0;

      if (colonneTri === "dateCreation" || colonneTri === "dateLimite") {
        resultat = (a[colonneTri] || "").localeCompare(b[colonneTri] || "");
      } else if (colonneTri === "idPriorite") {
        resultat = Number(a.idPriorite) - Number(b.idPriorite);
      } else if (colonneTri === "idCategorie") {
        resultat = getLibelleCategorie(a.idCategorie).localeCompare(
          getLibelleCategorie(b.idCategorie),
          "fr"
        );
      } else if (colonneTri === "idStatut") {
        resultat = getLibelleStatut(a.idStatut).localeCompare(
          getLibelleStatut(b.idStatut),
          "fr"
        );
      } else if (colonneTri === "idRecurrence") {
        resultat = getLibelleRecurrence(a.idRecurrence).localeCompare(
          getLibelleRecurrence(b.idRecurrence),
          "fr"
        );
      }

      return ordreTri === "asc" ? resultat : -resultat;
    });
  }

  //Message si aucune tâche ne correspond
  if (tachesAffichees.length === 0) {
    let message = voirTerminees
      ? "Aucune tâche terminée."
      : "Aucune tâche à afficher.";
    tbody.insertAdjacentHTML(
      "beforeend",
      `<tr><td colspan="11" class="tableau-vide">${message}</td></tr>`
    );
    return;
  }

  let html = "";

  tachesAffichees.forEach(function (tache) {
    //On retrouve les libellés dans les listes JSON grâce à find()
    let prioriteObj = priorityList.find(
      (element) => element.idPriorite == tache.idPriorite
    );
    let priorite = prioriteObj ? prioriteObj.priorite : "-";

    let categorieObj = categoryList.find(
      (element) => element.idCategorie == tache.idCategorie
    );
    let categorie = categorieObj ? categorieObj.categorie : "-";

    let statutObj = statusList.find(
      (element) => element.idStatut == tache.idStatut
    );
    let statut = statutObj ? statutObj.statut : "-";

    let recurrenceObj = recurrenceList.find(
      (element) => element.idRecurrence == tache.idRecurrence
    );
    let recurrence = recurrenceObj ? recurrenceObj.recurrence : "-";

    //On génère un bouton par statut, le statut actuel est désactivé
    let boutonsStatut = "";
    statusList.forEach(function (s) {
      let estActuel = s.idStatut == tache.idStatut;
      boutonsStatut += `
        <button
          type="button"
          class="btn-statut ${estActuel ? "statut-actif" : ""}"
          data-taskid="${tache.idTache}"
          data-status="${s.idStatut}"
          onclick="changerStatut(${tache.idTache}, ${s.idStatut})"
          ${estActuel ? "disabled" : ""}
        >
          ${s.statut}
        </button>
      `;
    });

    //Ligne HTML de la tâche
    html += `
      <tr>
        <td>${tache.idTache}</td>
        <td>${tache.titreTache}</td>
        <td>${tache.descriptionTache}</td>
        <td>${tache.dateCreation}</td>
        <td>${tache.dateLimite}</td>
        <td>${priorite}</td>
        <td>${categorie}</td>
        <td>${statut}</td>
        <td>${recurrence}</td>
        <td>
          <div class="actions-statut">${boutonsStatut}</div>
        </td>
        <td>
          <div class="actions-tache">
            <button type="button" class="btn-modifier" onclick="modifierTache(${tache.idTache})">Modifier</button>
            <button type="button" class="btn-supprimer" onclick="supprimerTache(${tache.idTache})">Supprimer</button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.insertAdjacentHTML("beforeend", html);
}

//Fonction appelée au clic sur un bouton de statut
function changerStatut(idTache, nouveauIdStatut) {
  //On relit le localStorage pour être sûr d'avoir la liste à jour
  let tachesString = localStorage.getItem("taskList");
  if (tachesString) {
    taskList = JSON.parse(tachesString);
  }

  //On cherche la tâche correspondante avec son id
  let tacheTrouvee = taskList.find((tache) => tache.idTache == idTache);
  if (!tacheTrouvee) {
    return;
  }

  //On met à jour le statut et on réenregistre dans le localStorage
  tacheTrouvee.idStatut = nouveauIdStatut;
  localStorage.setItem("taskList", JSON.stringify(taskList));
  console.log("Statut mis à jour :", tacheTrouvee);

  //On rafraîchit le tableau
  afficherTaches();
}

//Redirige vers le formulaire avec l'id de la tâche à modifier
function modifierTache(idTache) {
  window.location.href = "nvlTache.html?edit=" + idTache;
}

//Supprime une tâche du localStorage après confirmation
function supprimerTache(idTache) {
  if (!confirm("Voulez-vous vraiment supprimer cette tâche ?")) {
    return;
  }

  let tachesString = localStorage.getItem("taskList");
  if (tachesString) {
    taskList = JSON.parse(tachesString);
  }

  //On garde toutes les tâches sauf celle qu'on supprime
  taskList = taskList.filter((tache) => tache.idTache != idTache);
  localStorage.setItem("taskList", JSON.stringify(taskList));
  console.log("Tâche supprimée, id :", idTache);

  afficherTaches();
}
