//Ceci nous sert de voir si on arrive à bien voir le catalogue
console.log(catalogue)
//On defini les valeurs à utilisé plus tard
let musicHeros = document.getElementById("musicHeros")
let musicPath = "../assets/audio/";
let imgPath = "../assets/images/";
// Ici c'est la boucle de condition qui ajoute les objets créer dans music.js
for (let track of catalogue) {
    musicHeros.innerHTML += `
    <div id="${track.id}" class="musicHeroDiv">
    <img src="${imgPath + track.img.src}" class="trackImg">
            <h2>${track.name}</h2>
            <h3>${track.genre}</h3>
            <h4>👤${track.producer} 🎹${track.note} ⚡${track.BPM} BPM</h4>
            <h4>${track.price} CHF</h4>
            <audio controls src="${musicPath + track.audio.src}" class="trackfile"></audio>
            </div>
            `
        }
