// TP3 · Partie A : la page de connexion
// Fichier : js/login.js
// Syntaxe : fonctions fléchées, fonction nommée, Promise, async/await, try/catch/finally, throw

const MOT_DE_PASSE = "javascript2026";

// Étape 1 : fonction fléchée qui vérifie que le mot de passe fait au moins 8 caractères
const longueurValide = password => password.length >= 8;

// Sélection des éléments du DOM
const formulaire = document.getElementById("formulaire");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const erreurPassword = document.getElementById("erreur-password");
const bouton = document.getElementById("bouton");
const message = document.getElementById("message");

// Étape 2 : validation en direct pendant la saisie (événement input)
passwordInput.addEventListener("input", () => {
   if (!longueurValide(passwordInput.value)) {
      erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
   } else {
      erreurPassword.textContent = "";
   }
});

// Étape 3 : vérification de la saisie avec throw
function verifierSaisie(username, password) {
   if (!username || !password) {
      throw new Error("Veuillez remplir tous les champs.");
   }
   if (!longueurValide(password)) {
      throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
   }
}

// Étape 4 : simulation du serveur avec une Promise (résolue/rejetée après 1,5 s)
function verifierConnexion(username, password) {
   return new Promise((resolve, reject) => {
      setTimeout(() => {
         if (password === MOT_DE_PASSE) {
            resolve(username);
         } else {
            reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
         }
      }, 1500);
   });
}

// Étape 5 : connexion avec async / await
formulaire.addEventListener("submit", async e => {
   e.preventDefault();

   const username = usernameInput.value.trim();
   const password = passwordInput.value;

   try {
      verifierSaisie(username, password);
      bouton.disabled = true;
      bouton.textContent = "Connexion...";
      message.textContent = "";

      await verifierConnexion(username, password);

      window.location.href = `todo.html?username=${username}`;
   } catch (erreur) {
      message.textContent = erreur.message;
   } finally {
      bouton.disabled = false;
      bouton.textContent = "Se connecter";
   }
});
