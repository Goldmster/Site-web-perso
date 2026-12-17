let listePanier = document.getElementById("liste-panier");
let totalPanier = document.getElementById("total-panier");
let btnVider = document.getElementById("btn-vider");
let imgPath = "../assets/images/";

// On récupère le panier enregistré (une liste d'id), ou une liste vide
// Used to convert a JSON string into a JavaScript object or array.
let panier = JSON.parse(localStorage.getItem("panier")) || [];

// Afficher le panier
function afficherPanier() {
    listePanier.innerHTML = "";
    let total = 0;

    // 1. On affiche les prods dont l'id est dans le panier
    for (let track of catalogue) {
        if (panier.includes(track.id)) {
            listePanier.innerHTML += `
            <li>
                <img src="${imgPath + track.img.src}" class="trackImg">
                ${track.name} - ${track.price} CHF
                <button id="retirer-${track.id}">Retirer</button>
            </li>
            `;
            // parseFloat lit le nombre même si le prix est "15 CHF"
            total = total + parseFloat(track.price);
        }
    }

    // 2. On relie les boutons "Retirer"
    for (let track of catalogue) {
        if (panier.includes(track.id)) {
            let bouton = document.getElementById("retirer-" + track.id);
            bouton.addEventListener("click", () => {
                retirer(track.id);
            });
        }
    }

    // 3. Total ou message "vide"
    if (panier.length === 0) {
        totalPanier.innerText = "Ton panier est vide";
    } else {
        totalPanier.innerText = "Total : " + total + " CHF";
    }
}

// Retirer une prod : on garde tous les id sauf celui-là
function retirer(id) {
    panier = panier.filter((x) => x !== id);
    // convertit une valeur JavaScript (objet, tableau, etc.) en une chaîne de caractères au format JSON
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
}

// Vider tout le panier
btnVider.addEventListener("click", () => {
    panier = [];
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
});

afficherPanier();