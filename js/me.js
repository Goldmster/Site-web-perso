// ========================================
// INTRODUCTION PERSONNALISÉE
// ========================================

// Récupérer la section Introduction
let introduction = document.getElementById("introduction");

// "user" vient de main.js (chargé avant ce fichier)
if (typeof user === "undefined") {
    console.error("main.js n'est pas chargé : ajoute <script src=\"../js/main.js\"></script> avant me.js");
}
const nomAffiche = (typeof user !== "undefined") ? user : "User";

// Afficher le message
if (introduction) {
    introduction.innerText = "Bienvenue " + nomAffiche + " ! Découvrez mon parcours, mes compétences et mes différentes expériences à travers cette page About.";
} 