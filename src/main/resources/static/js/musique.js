// Liste fictive de musiques (tu pourras plus tard les récupérer depuis ton API Spring Boot)
const musics = [
  { title: "Calm Vibes", artist: "Amina", cover: "img/cover1.jpg", src: "music1.mp3" },
  { title: "Tropical Flow", artist: "Yannis", cover: "img/cover2.jpg", src: "music2.mp3" },
  { title: "Deep Journey", artist: "K-Lon", cover: "img/cover3.jpg", src: "music3.mp3" },
];

// Chargement initial
const musicList = document.getElementById("musicList");
const player = document.getElementById("player");
const currentSong = document.getElementById("currentSong");

// Fonction d'affichage
function displayMusic(list) {
  musicList.innerHTML = "";
  list.forEach((m, index) => {
    const div = document.createElement("div");
    div.className = "bg-gray-800 rounded-lg p-3 hover:bg-gray-700 cursor-pointer text-center";
    div.innerHTML = `
      <img src="${m.cover}" class="rounded-lg mb-2 mx-auto">
      <p class="font-semibold text-sm">${m.title}</p>
      <p class="text-xs text-gray-400">${m.artist}</p>
    `;
    div.addEventListener("click", () => playMusic(index));
    musicList.appendChild(div);
  });
}

// Lecture d’une musique
function playMusic(index) {
  const m = musics[index];
  player.src = m.src;
  player.play();
  currentSong.textContent = `${m.title} - ${m.artist}`;

  // Lecture en continu automatique
  player.onended = () => {
    const nextIndex = (index + 1) % musics.length;
    playMusic(nextIndex);
  };
}

// Recherche
document.getElementById("searchInput").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = musics.filter(m => m.title.toLowerCase().includes(query) || m.artist.toLowerCase().includes(query));
  displayMusic(filtered);
});

// Charger tout au démarrage
displayMusic(musics);
