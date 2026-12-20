let musicHeros = document.getElementById("musicHeros")
let packsHeros = document.getElementById("packsHeros")

let messagePanier = document.getElementById("message-panier");
let musicPath = "../assets/audio/";
let imgPath = "../assets/images/";

// 1. Afficher chaque prod, avec un bouton qui a un id unique : btn-1, btn-2, ...
for (let track of catalogue) {
    musicHeros.innerHTML += `
    <div id="${track.id}" class="musicHeroDiv">
    <img src="${imgPath + track.img.src}" class="trackImg">
            <h2>${track.name}</h2>
            <h3>${track.genre}</h3>
            <h4>👤${track.producer} 🎹${track.note} ⚡${track.BPM} BPM</h4>
            <h4>${track.price} CHF</h4>
            <audio controls src="${musicPath + track.audio.src}" class="trackfile"></audio>
            <button id="btn-${track.id}">Ajouter au panier</button>
            </div>
            `
}

// Affichage des packs
for (let track of packs) {
    packsHeros.innerHTML += `
    <div id="${track.id}" class="musicHeroDiv">
    <img src="${imgPath + track.img.src}" class="trackImg">
            <h2>${track.name}</h2>
            <h3>${track.genre}</h3>
            <h4>👤${track.producer}</h4>
            <h4>${track.price} CHF</h4>
            <audio controls src="${musicPath + track.audio.src}" class="trackfile"></audio>
            <button id="btn-${track.id}">Ajouter au panier</button>
            </div>
            `
}

// 2. Relier chaque bouton à sa prod
//    (on le fait APRÈS la première boucle, car innerHTML += efface
//     les clics déjà reliés)
for (let track of catalogue) {
    let bouton = document.getElementById("btn-" + track.id);
    bouton.addEventListener("click", () => {
        ajouter(track.id, track.name);
    });
}

for (let track of packs) {
    let bouton = document.getElementById("btn-" + track.id);
    bouton.addEventListener("click", () => {
        ajouter(track.id, track.name);
    });
}


// 3. Ajouter une prod au panier
function ajouter(id, nom) {
    // On récupère le panier enregistré (une liste d'id), ou une liste vide
    let panier = JSON.parse(localStorage.getItem("panier")) || [];

    if (panier.includes(id)) {
        messagePanier.innerText = nom + " est déjà dans le panier";
    } else {
        panier.push(id);
        // On enregistre le panier (comme sessionStorage, mais il reste après la fermeture)
        localStorage.setItem("panier", JSON.stringify(panier));
        messagePanier.innerText = nom + " ajouté au panier ✅";
    }

    // Le message disparaît après 3 secondes
    setTimeout(() => {
        messagePanier.innerText = "";
    }, 3000);
}