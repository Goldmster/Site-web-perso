// ========================================
// INTRODUCTION PERSONNALISÉE
// ========================================

// Demander le nom à chaque entrée sur la page
// let user = prompt("Quel est ton nom ?");

// // Nom par défaut si la personne annule ou laisse vide
// if (!user || user.trim() === "") {
//     user = "User";
// }

// Récupérer la section Introduction
let introduction = document.getElementById("introduction");

// // Afficher le message
if (introduction) {
    introduction.innerText = "Bienvenue " + user + " ! Découvrez mon parcours, mes compétences et mes différentes expériences à travers cette page About.";
}
// // Copie le fichier
// const copyBtn = document.getElementById('copyBtn');
// const lienUrl = "file:///C:/Users/briebaichoz/source/Repos/Site-web-perso/assets/docs/CV%20Bright%20C.%20Ebai.pdf"; // URL à copier

// copyBtn.addEventListener('click', async () => {
//     try {
//         await navigator.clipboard.writeText(lienUrl);
//         alert("Lien copié !");
//     } catch (err) {
//         console.error('Erreur lors de la copie:', err);
//     }
// });