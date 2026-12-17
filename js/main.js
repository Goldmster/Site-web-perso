// ========================================
// NOM DE L'UTILISATEUR (partagé entre les pages)
// ========================================
// Ce fichier est chargé AVANT home.js et me.js, sur chaque page.
// La variable globale "user" peut donc être utilisée par les autres scripts.
//
// Le nom voyage de 2 façons (si l'une échoue, l'autre prend le relais) :
//   1. dans le lien entre les pages  -> about.html?user=Bright
//   2. dans sessionStorage (mémoire de l'onglet)

// ---- 1. Retrouver le nom --------------------------------
let user = null;

// a) dans l'adresse de la page (lien venant de l'accueil)
const paramNom = new URLSearchParams(location.search).get("user");
if (paramNom && paramNom.trim() !== "") {
    user = paramNom.trim().slice(0, 40);
}

// b) sinon dans la mémoire de l'onglet
//    (try/catch : certains navigateurs bloquent le stockage sur un fichier local)
if (!user) {
    try {
        user = sessionStorage.getItem("user");
    } catch (e) { /* stockage indisponible */ }
}

// ---- 2. Le demander, UNIQUEMENT sur la page d'accueil ----
// (la page d'accueil est la seule qui contient l'élément #greeting)
if (!user && document.getElementById("greeting")) {
    const reponse = prompt("Quel est ton nom ?");

    // "reponse" vaut null si la personne clique sur Annuler
    if (reponse && reponse.trim() !== "") {
        user = reponse.trim().slice(0, 40);
    }
}

// ---- 3. Nom par défaut + sauvegarde ---------------------
if (!user) {
    user = "User";            // non sauvegardé : sera redemandé sur l'accueil
} else {
    try {
        sessionStorage.setItem("user", user);
    } catch (e) { /* stockage indisponible : le lien suffira */ }
}

// ---- 4. Ajouter le nom aux liens internes ---------------
// Ainsi, même dans un nouvel onglet, la page suivante connaît le nom.
if (user !== "User") {
    document.querySelectorAll("a[href]").forEach((lien) => {
        const href = lien.getAttribute("href");
        // On ne touche qu'aux pages .html du site (pas aux liens externes, # ou mailto)
        if (/^(https?:|mailto:|tel:|#)/i.test(href)) return;
        if (!/\.html($|[?#])/i.test(href)) return;

        const url = new URL(href, location.href);
        url.searchParams.set("user", user);
        lien.href = url.href;
    });
}