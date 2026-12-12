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

//Liste récurrence
let recurrenceList = [
  { idRecurrence: 1, recurrence: "Aucune" },
  { idRecurrence: 2, recurrence: "Quotidienne" },
  { idRecurrence: 3, recurrence: "Hebdomadaire" },
  { idRecurrence: 4, recurrence: "Mensuelle" },
  { idRecurrence: 5, recurrence: "Annuelle" },
];

//Complétion liste priorité
priorityList.forEach(function (item) {
  //On créer la variable option dans laquelle on attribue l'élement html option  en y intégrant dynamiquement les items
  let option = `<option value = "${item.idPriorite}">${item.priorite}</option>`;
  //On récupère l'élément liste pour y insérer dynamiquement chaque option
  document.getElementById("idPriorite").insertAdjacentHTML("beforeend", option);
});

//Complétion liste catégorie
categoryList.forEach(function (item) {
  //On créer la variable option dans laquelle on attribue l'élement html option  en y intégrant dynamiquement les items
  let option = `<option value = "${item.idCategorie}">${item.categorie}</option>`;
  //On récupère l'élément liste pour y insérer dynamiquement chaque option
  document.getElementById("idCategorie").insertAdjacentHTML("beforeend", option);
});

//Complétion liste statut
statusList.forEach(function (item) {
  //On créer la variable option dans laquelle on attribue l'élement html option  en y intégrant dynamiquement les items
  let option = `<option value = "${item.idStatut}">${item.statut}</option>`;
  //On récupère l'élément liste pour y insérer dynamiquement chaque option
  document.getElementById("idStatut").insertAdjacentHTML("beforeend", option);
});

//Complétion liste recurrence
recurrenceList.forEach(function (item) {
  //On créer la variable option dans laquelle on attribue l'élement html option  en y intégrant dynamiquement les items
  let option = `<option value = "${item.idRecurrence}">${item.recurrence}</option>`;
  //On récupère l'élément liste pour y insérer dynamiquement chaque option
  document.getElementById("idRecurrence").insertAdjacentHTML("beforeend", option);
});

//GetElementById
let getTitreTache = document.getElementById('titreTache');
let getDescriptionTache = document.getElementById('descriptionTache');
let getDateCreation = document.getElementById('dateCreation');
let getDateLimite = document.getElementById('dateLimite');
let getIdPriorite = document.getElementById('idPriorite');
let getIdCategorie = document.getElementById('idCategorie');
let getIdStatut = document.getElementById('idStatut');
let getIdRecurrence = document.getElementById('idRecurrence');

let getFormTache = document.getElementById('formTache');

//On vérifie si on arrive sur la page pour modifier une tâche existante (?edit=id)
let params = new URLSearchParams(window.location.search);
let idEdition = params.get("edit");

if (idEdition) {
  let tachesString = localStorage.getItem("taskList");
  if (tachesString) {
    let taskList = JSON.parse(tachesString);
    let tacheAModifier = taskList.find((tache) => tache.idTache == idEdition);

    //Si la tâche existe, on préremplit le formulaire avec ses valeurs
    if (tacheAModifier) {
      getTitreTache.value = tacheAModifier.titreTache;
      getDescriptionTache.value = tacheAModifier.descriptionTache;
      getDateCreation.value = tacheAModifier.dateCreation;
      getDateLimite.value = tacheAModifier.dateLimite;
      getIdPriorite.value = tacheAModifier.idPriorite || "";
      getIdCategorie.value = tacheAModifier.idCategorie || "";
      getIdStatut.value = tacheAModifier.idStatut || "";
      getIdRecurrence.value = tacheAModifier.idRecurrence || "";

      //On adapte le titre et le texte du bouton
      document.querySelector("section h2").textContent = "Modifier la tâche";
      document.querySelector("#formTache button").textContent = "Enregistrer les modifications";
    }
  }
}

//Fonction appelée au clic sur le bouton "Ajouter"
function saveTask() {
  //Vérification des champs obligatoires
  if (!getFormTache.reportValidity()) {
    return;
  }

  //On lit les valeurs saisies dans le formulaire
  let titreTache = getTitreTache.value;
  let descriptionTache = getDescriptionTache.value;
  let dateCreation = getDateCreation.value;
  let dateLimite = getDateLimite.value;
  let idPriorite = Number(getIdPriorite.value);
  let idCategorie = Number(getIdCategorie.value);
  let idStatut = Number(getIdStatut.value);
  let idRecurrence = Number(getIdRecurrence.value);
  console.log(titreTache, descriptionTache, dateCreation, dateLimite, idPriorite, idCategorie, idStatut, idRecurrence);

  //On initialise le tableau vide et on récupère depuis le localStorage
  let taskList = [];
  let tachesString = localStorage.getItem("taskList");
  if (tachesString) {
    taskList = JSON.parse(tachesString);
  }
  console.log("Liste avant ajout :", taskList);

  //Si on est en mode modification, on met à jour la tâche existante
  if (idEdition) {
    let tacheAModifier = taskList.find((tache) => tache.idTache == idEdition);
    if (tacheAModifier) {
      tacheAModifier.titreTache = titreTache;
      tacheAModifier.descriptionTache = descriptionTache;
      tacheAModifier.dateLimite = dateLimite;
      tacheAModifier.idPriorite = idPriorite;
      tacheAModifier.idCategorie = idCategorie;
      tacheAModifier.idStatut = idStatut;
      tacheAModifier.idRecurrence = idRecurrence;
    }

    localStorage.setItem("taskList", JSON.stringify(taskList));
    window.location.href = "listeTache.html";
    return;
  }

  //Création d'une nouvelle tâche (on prend l'id max + 1 pour éviter les doublons après suppression)
  let idTache = taskList.length > 0 ? Math.max(...taskList.map((t) => t.idTache)) + 1 : 1;
  let nouvelleTache = {
    idTache: idTache,
    titreTache: titreTache,
    descriptionTache: descriptionTache,
    dateCreation: dateCreation,
    dateLimite: dateLimite,
    idPriorite: idPriorite,
    idCategorie: idCategorie,
    idStatut: idStatut,
    idRecurrence: idRecurrence
  };
  console.log("Nouvelle tâche :", nouvelleTache);

  //On ajoute la tâche à la fin de la liste
  taskList.push(nouvelleTache);
  console.log("Liste après ajout :", taskList);

  //On l'enregistre dans le localStorage
  let taskListString = JSON.stringify(taskList);
  localStorage.setItem("taskList", taskListString);

  //Réinitialisation du formulaire
  getFormTache.reset();
  //On remet la date de création car vidée par reset
  getDateCreation.value = dateCreation;

  //Redirection vers la liste des tâches
  window.location.href = "listeTache.html";
}