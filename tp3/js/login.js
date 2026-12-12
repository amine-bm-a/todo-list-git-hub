const MOT_DE_PASSE = "javascript2026";
const longueurValide = password => password.length >= 8;


const formulaire = document.getElementById("formulaire");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const erreurPassword = document.getElementById("erreur-password");
const bouton = document.getElementById("bouton");
const message = document.getElementById("message");


passwordInput.addEventListener("input", () => {
   if (!longueurValide(passwordInput.value)) {
      erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
   } else {
      erreurPassword.textContent = "";
   }
});

function verifierSaisie(username, password) {
   if (!username || !password) {
      throw new Error("Veuillez remplir tous les champs.");
   }
   if (!longueurValide(password)) {
      throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
   }
}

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
