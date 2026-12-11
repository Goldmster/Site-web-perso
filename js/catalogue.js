console.log(catalogue)
let musicHeros = document.getElementById("musicHeros")
let musicPath = "../assets/audio/";
let imgPath = "../assets/images/";


for (let track of catalogue) {
    musicHeros.innerHTML += `
        <div id="${track.id}" class="musicHeroDiv">
            <img src="${imgPath + track.img.src}" class="trackImg">
            <h2>${track.name}</h2>
            <h3>${track.genre}</h3>
            <h4>👤${track.producer} 🎹${track.note} ⚡${track.BPM}BPM</h4>
            <h4>${track.price}CHF</h4>
            <audio id=id="voicemail" controls src="${musicPath + track.audio.src}" class="trackfile"></audio>
        </div>
        `
}

