// ===== MODE SOMBRE / CLAIR (bouton en haut à droite) =====
const boutonNuit = creer("button", "btn-panier", "🌙 Mode nuit");
boutonNuit.style.cssText = "position:fixed; top:15px; right:15px; margin:0; z-index:5;";
body.appendChild(boutonNuit);

function appliquerMode(sombre) {
    body.classList.toggle("sombre", sombre);
    boutonNuit.textContent = sombre ? "☀️ Mode jour" : "🌙 Mode nuit";
    localStorage.setItem("mode", sombre ? "sombre" : "clair");
}
appliquerMode(localStorage.getItem("mode") === "sombre");

boutonNuit.addEventListener("click", () => {
    appliquerMode(!body.classList.contains("sombre"));
});

// ===== BOÎTES (toutes cachées au départ) =====
const STYLE_CHAMP = "display:block; margin:8px auto; padding:8px; width:80%; box-sizing:border-box;";

const champ = creer("input", "", "");
champ.placeholder = "🔍 Rechercher une prod...";
champ.style.cssText = "display:block; margin:20px auto; padding:10px; width:300px;";

const boiteConnexion = creer("div", "carte cache", `
    <h2>👤 Connexion</h2>
    <p class="message"></p>
    <input class="c-pseudo" placeholder="Pseudo" style="${STYLE_CHAMP}">
    <input class="c-mdp" type="password" placeholder="Mot de passe" style="${STYLE_CHAMP}">
    <div class="boutons">
        <button class="c-connexion">Se connecter</button>
        <button class="c-inscription">Créer un compte</button>
    </div>
`);

const boitePanier = creer("div", "carte cache", `
    <h2>🛒 Panier</h2>
    <p class="contenu" style="white-space:pre-line"></p>
`);

const boiteAdmin = creer("div", "carte cache", `
    <h2>🛠 Espace admin</h2>
    <p class="users"></p>
    <h3>Ajouter une prod</h3>
    <input class="a-nom" placeholder="Nom de la prod" style="${STYLE_CHAMP}">
    <input class="a-prix" type="number" placeholder="Prix (CHF)" style="${STYLE_CHAMP}">
    <input class="a-lien" placeholder="Lien SoundCloud (https://...)" style="${STYLE_CHAMP}">
    <div class="boutons">
        <button class="a-ajouter">Ajouter</button>
    </div>
    <p class="message"></p>
`);

liste.before(champ, boiteConnexion, boitePanier, boiteAdmin);

// Raccourcis vers les éléments des boîtes
const messageConnexion = boiteConnexion.querySelector(".message");
const champPseudo = boiteConnexion.querySelector(".c-pseudo");
const champMdp = boiteConnexion.querySelector(".c-mdp");
const contenuPanier = boitePanier.querySelector(".contenu");
const listeUsers = boiteAdmin.querySelector(".users");
const adminNom = boiteAdmin.querySelector(".a-nom");
const adminPrix = boiteAdmin.querySelector(".a-prix");
const adminLien = boiteAdmin.querySelector(".a-lien");
const messageAdmin = boiteAdmin.querySelector(".message");

// ===== RECHERCHE =====
// #region RECHERCHE
champ.addEventListener("input", () => {
    const recherche = champ.value.toLowerCase();
    document.querySelectorAll(".prod").forEach((prod) => {
        prod.classList.toggle("cache", !nomDe(prod).toLowerCase().includes(recherche));
    });
});
// #endregion

// ===== CARTES DES PRODS =====
// Branche les boutons "Acheter" et "Supprimer" d'une carte
function activerCarte(prod) {
    const nom = nomDe(prod);
    const prix = parseInt(prod.querySelector("#prix").textContent); // "15 CHF" -> 15

    // Acheter : il faut être connecté
    prod.querySelector("#achat").addEventListener("click", () => {
        if (!connecte) {
            ouvrirConnexion("Connecte-toi pour acheter 🙂");
            return;
        }
        if (panier.some((article) => article.nom === nom)) {
            panier = panier.filter((article) => article.nom !== nom);
        } else {
            panier.push({ nom, prix });
        }
        majPanier();
    });
}

// ===== DÉMARRAGE =====
document.querySelectorAll(".prod").forEach((prod) => {
    if (supprimees.includes(nomDe(prod))) {
        prod.remove();
    } else {
        activerCarte(prod);
    }
});
function toggleSample(songname) {
    const element = document.getElementById(songname);
    const styles = window.getComputedStyle(element);
    const visibility = styles.getPropertyValue('visibility');
    if (visibility == "hidden") document.getElementById(songname).style.visibility = "visible";
    else document.getElementById(songname).style.visibility = "hidden";
}

ajoutees.forEach(ajouterCarte);

majPanier();
majInterface();