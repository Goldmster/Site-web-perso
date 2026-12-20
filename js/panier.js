let listePanier = document.getElementById("liste-panier");
let totalPanier = document.getElementById("total-panier");
let btnVider = document.getElementById("btn-vider");
let imgPath = "../assets/images/";

// Toutes les prods ET tous les packs dans une seule liste
let tout = catalogue.concat(packs);

// On récupère le panier enregistré (une liste d'id), ou une liste vide
let panier = JSON.parse(localStorage.getItem("panier")) || [];

// Afficher le panier
function afficherPanier() {
    listePanier.innerHTML = "";
    let total = 0;
    let nombre = 0;

    // 1. On affiche les prods dont l'id est dans le panier
    for (let track of tout) {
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
            nombre = nombre + 1;
        }
    }

    // 2. On relie les boutons "Retirer" (après la boucle, à cause de innerHTML +=)
    for (let track of tout) {
        if (panier.includes(track.id)) {
            let bouton = document.getElementById("retirer-" + track.id);
            bouton.addEventListener("click", () => {
                retirer(track.id);
            });
        }
    }

    // 3. Total + nombre d'articles, ou message "vide"
    if (nombre === 0) {
        totalPanier.innerText = "Ton panier est vide";
    } else {
        let mot = "articles";
        if (nombre === 1) {
            mot = "article";
        }
        totalPanier.innerText = "Total : " + total + " CHF (" + nombre + " " + mot + ")";
    }
}

// Retirer une prod : on garde tous les id sauf celui-là
function retirer(id) {
    panier = panier.filter((x) => x !== id);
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