let user = sessionStorage.getItem("user");

// Si aucun nom n'est enregistré, on le demande (une seule fois)
if (!user) {
    const reponse = prompt("Quel est ton nom ?");

    if (user && reponse.trim() !== "") {
        user = reponse.trim();
        // sauvegardé uniquement pendant la session
        sessionStorage.setItem("user", user)
    } else {
        // Nom par défaut, non sauvegardé : la question sera reposée la prochaine fois
        user = "User";
    }
    // Afficher le message
}

const introduction = document.getElementById("introduction");
