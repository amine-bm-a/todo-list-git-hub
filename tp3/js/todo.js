let taches = [];
let filtreActuel = "toutes"; 
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");
const bienvenue = document.getElementById("bienvenue");

if (!username) {
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

const formTache = document.getElementById("form-tache");
const nouvelleTache = document.getElementById("nouvelle-tache");
const message = document.getElementById("message");
const chargement = document.getElementById("chargement");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");
const filtres = document.querySelectorAll(".filtre");

async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Impossible de charger les tâches.");
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (err) {
    message.textContent = "Impossible de charger les tâches.";
  } finally {
    chargement.hidden = true; 
  }
}

function afficherTaches() {
  liste.innerHTML = "";

  const tachesAFiltrer = taches.filter(tache => {
    if (filtreActuel === "toutes") return true;
    if (filtreActuel === "afaire") return !tache.terminee;
    if (filtreActuel === "terminees") return tache.terminee;
    return true;
  });

  tachesAFiltrer.forEach(tache => {
    const index = taches.indexOf(tache);

    const li = document.createElement("li");
    if (tache.terminee) li.classList.add("terminee");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tache.terminee;
    checkbox.dataset.index = index;

    const span = document.createElement("span");
    span.textContent = tache.texte;

    li.appendChild(checkbox);
    li.appendChild(span);
    liste.appendChild(li);
  });

  const nbTerminees = taches.reduce((total, t) => (t.terminee ? total + 1 : total), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

formTache.addEventListener("submit", e => {
  e.preventDefault();

  const texte = nouvelleTache.value.trim();
  if (!texte) return; 
  const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
  if (existe) {
    message.textContent = "Cette tâche existe déjà.";
    return;
  }

  taches.push({ texte, terminee: false });
  nouvelleTache.value = "";
  afficherTaches();

  message.textContent = "Tâche ajoutée";
  setTimeout(() => {
    message.textContent = "";
  }, 2000);
});

liste.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    const index = e.target.dataset.index;
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

filtres.forEach(bouton => {
  bouton.addEventListener("click", () => {
    filtreActuel = bouton.dataset.filtre;

    filtres.forEach(b => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherTaches();
  });
});

chargerTaches();
