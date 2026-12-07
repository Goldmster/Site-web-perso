// ========================================
// INTRODUCTION PERSONNALISÉE
// ========================================

// Demander le nom à chaque entrée sur la page
let user = prompt("Quel est ton nom ?");

// Nom par défaut si la personne annule ou laisse vide
if (!user || user.trim() === "") {
    user = "User";
}

// Récupérer la section Introduction
const introduction = document.getElementById("introduction");

// Afficher le message
if (introduction) {
    introduction.innerText = "Bienvenue " + user + " ! Découvrez mon parcours, mes compétences et mes différentes expériences à travers cette page About.";
}