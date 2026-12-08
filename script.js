const ME = {
  name: "!Drifter 54",                       
  roles: [                            
    "Uygulama geliştiricisiyim.",
    "Modcuyum.",
    "Tool (alet) geliştiricisiyim.",
    "Biriyim",
    "Sabitçi değilim, Projelerim geniş alanlara yayılır.",
  ],
  skills: ["HTML", "CSS", "JavaScript", "Node.js", "Git", "Java", "Prompter", "Driver level C# hook"],
};

const PROJECTS = [
{
    title: "DriftPaint (.PY app)",
    desc: "Linux için geliştirilmiş gelişmiş çizim uygulaması. Perspective Warp, ONNX model seçimi, gelişmiş nesne seçimi ve daha fazlası.",
    video: "./videos/1.webm",
    color: "#bfe3ff",
    tags: ["ONNX", "Python", "PySide6", "IDE: terminal"],
    demo: "",
    code: "https://github.com/mahmudplayer/DriftPaint",
},
  {
    title: "WorldGrid (.jar)",
    desc: "Minecraft Java Edition için geliştirmiş olduğum oynama menüsünü daha mantıklı ve düzenli yapmanız için bulabileceğiniz tek mod.(bildiğim kadarıyla)",
    video: "./videos/2.mp4",
    color: "#bfe3ff",
    tags: ["Java 25", "Python 3.12", "IDE: terminal"],
    demo: "",
    code: "https://github.com/mahmudplayer/WorldGrid-.jar-",
},
  {
    title: "BedrockyCreator (.jar)",
    desc: "Minecraft Java Edition için geliştirmiş Eski güncellenmeyen inventory menüsünü bedrocktaki modern ve hızlı erişilebilir düzen ile değiştiren tasarımımı içeren modum...",
    video: "./videos/3.mp4",
    color: "#bfe3ff",
    tags: ["Java 25", "Python 3.12", "IDE: terminal"],
    demo: "",
    code: "https://github.com/mahmudplayer/BedrockyCreator-.jar-",
    },
  {
    title: "VV; DX2GL (.zip -iris s.)",
    desc: "DX2GL api'mu kullanarak Minecraft Bedrockt Edition' da olan directX12.0 ile çalışan kapalı kaynak kodlu vibrant visuals' ı, Aynı oyunun java versiyonunun resmi olmayan iris moduna uygun olacak şekilde portladığım bir proje... ",
    video: "./videos/4.mp4",
    color: "#c9f2d3",
    tags: ["C#", "DX", "OGL4.3", "IDE: notepad"],
    demo: "",
    code: "https://github.com/mahmudplayer/shiroi-visuals-r7-240-amd",
  },
    {
    title: "DX12_hook (.dll)",
    desc: "Bu proje, minecraft bedrock edition' un dx 11.1 kartlarda izin vermediği vibrant visuals dx 12.0 grafik modunu, daha oyun açılma itibarinden hook atarak memorydeki 2-4 bit' i değiştirme yoluyla etkinleştirmenizi sağlar sadece discrete kartlarda çalışır minimum gereksinim dx ddi: 12 + dx fl 11.1",
    image: "./videos/6.png",
    color: "#c9f2d3",
    tags: ["C#", "IDE: notepad"],
    demo: "",
    code: "https://github.com/mahmudplayer/12-2-11-DX-MCBE",
  },
      {
    title: "W2D-linux",
    desc: "Bu proje, windowstaki herşeyi tam anlamıyla linuxa portlamayı hedefler; tamamlanma yüzdesi: %43~",
    image: "./videos/22.png",
    color: "#c9f2d3",
    tags: ["C#", "Java", "Python3.12", "IDE: notepad"],
    demo: "",
    code: "",
  },
      {
    title: "Html5 anasayfa",
    desc: "Bu proje, Tarayıcıza erişilebilirliği kolay ve yeterli düzeyde özelleştirilebilir --örneğin arkaplan, tema, arkaplan sesi vb.-- html5 ana sayfa ekler...",
    color: "#c9f2d3",
    video: "./videos/5.mp4",
    tags: ["Html5(js+html+css)", "IDE: notepad"],
    demo: "",
    code: "https://github.com/mahmudplayer/html5main",
  },
        {
    title: "Pixel league",
    desc: "Yan tarafta geliştirdiğim ufak çaplı bir oyun, hala bitmiş değil ve sayısız bug' ı var eski bir projem olduğu için yeniden yazılmaya muhtaç",
    color: "#c9f2d3",
    video: "./videos/7.mp4",
    tags: ["Html5(js+html+css)", "IDE: notepad"],
    demo: "",
    code: "",
  },
          {
    title: "Traficco023",
    desc: "Yan tarafta geliştirdiğim başka bir proje/bir oyun, bilirsiniz işte heppimiz trafikli günde arabamızda drift ve makas atmak illaki istemişizdir ama yasalar buna engel oluyor işte bu projede yasalar yok ama ne yazıkki ilk sunum için daha bunun yolu çok uzun... 'Yasalar çiğnenmek için vardır...'~General Douglas MacArthur",
    color: "#c9f2d3",
    video: "./videos/8.mp4",
    tags: ["Html5(js+html+css)", "IDE: notepad"],
    demo: "",
    code: "",
  },
];

document.documentElement.dataset.theme = "dark";

const $ = (s) => document.querySelector(s);

$("#name").textContent = ME.name;
$("#year").textContent = new Date().getFullYear();
$("#skills").innerHTML = ME.skills.map((s) => `<li>${s}</li>`).join("");

(function typeLoop() {
  const el = $("#typed");
  let r = 0, i = 0, deleting = false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = ME.roles[0]; return; }
  function tick() {
    const word = ME.roles[r];
    i += deleting ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = deleting ? 40 : 80;
    if (!deleting && i === word.length) { deleting = true; delay = 1600; }
    else if (deleting && i === 0) { deleting = false; r = (r + 1) % ME.roles.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
})();

const grid = $("#grid");
const filters = $("#filters");
let active = "Hepsi";

function renderFilters() {
  const tags = ["Hepsi", ...new Set(PROJECTS.flatMap((p) => p.tags))];
  filters.innerHTML = tags
    .map((t) => `<button class="chip ${t === active ? "active" : ""}" data-tag="${t}">${t}</button>`)
    .join("");
}

function renderProjects() {
  const list = PROJECTS.filter((p) => active === "Hepsi" || p.tags.includes(active));
  grid.innerHTML = list
    .map((p) => {
      let media = "";
      if (p.video) {
        media = `
          <video src="${p.video}" autoplay muted loop playsinline></video>
          <button class="video-zoom" aria-label="Videoyu büyüt">
            <svg viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2"
                 stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6"/>
              <path d="M21 3l-7 7"/>
              <path d="M9 21H3v-6"/>
              <path d="M3 21l7-7"/>
            </svg>
          </button>
        `;
      } else if (p.image) {
        media = `<img src="${p.image}" alt="${p.title}" loading="lazy">`;
      } else if (p.emoji) {
        media = `<span class="card-emoji">${p.emoji}</span>`;
      }

      return `
      <article class="card">
        <div class="card-cover" style="--cover:${p.color}">
          ${media}
        </div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="card-links">
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Canlı demo</a>` : ""}
            ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">Kod</a>` : ""}
          </div>
        </div>
      </article>`;
    })
    .join("");
}

const lightbox = document.getElementById("videoLightbox");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxClose = document.getElementById("lightboxClose");

document.addEventListener("click", (e) => {
  const zoom = e.target.closest(".video-zoom");

  if (zoom) {
    const originalVideo = zoom.parentElement.querySelector("video");

    lightboxVideo.src = originalVideo.currentSrc || originalVideo.src;
    lightbox.classList.add("active");
    lightboxVideo.play().catch(() => {});
  }

  if (e.target === lightbox || e.target === lightboxClose) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

function closeLightbox() {
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
  lightbox.classList.remove("active");
}

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  active = btn.dataset.tag;
  renderFilters();
  renderProjects();
});

renderFilters();
renderProjects();

const PLAYLIST = [
  { title: "Sakura zxq", artist: "Developers Playlist", src: "./music/Sakura zxq 1 hour.mp3" },
  { title: "Undercity", artist: "Developers Playlist", src: "./undercity.mp3" },
  { title: "?_916", artist: "Developers Playlist", src: "./lmırl.mp3" },
  { title: "U.D.ML.", artist: "Developers Playlist", src: "./U.D. megalovania 1hr .mp3" },
];

(function initMusicPlayer() {
  const player = document.querySelector(".music-player");
  const audio = $("#playlistAudio");
  if (!player || !audio) return;

  const $p = (selector) => player.querySelector(selector);
  const playBtn = $p("#playBtn");
  const previousBtn = $p("#previousBtn");
  const nextBtn = $p("#nextBtn");
  const shuffleBtn = $p("#shuffleBtn");
  const repeatBtn = $p("#repeatBtn");
  const seekBar = $p("#seekBar");
  const volumeBar = $p("#volumeBar");
  const currentTime = $p("#currentTime");
  const duration = $p("#duration");
  const title = $p("#trackTitle");
  const artist = $p("#trackArtist");
  const status = $p("#playerStatus");
  const playlistItems = $p("#playlistItems");
  const trackCount = $p("#trackCount");
  const playlistPanel = $p("#playlistPanel");
  const playlistToggle = $p("#playlistToggle");

  let currentIndex = 0;
  let isSeeking = false;
  let shuffle = false;
  let repeatMode = 0;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  function renderPlaylist() {
    trackCount.textContent = `${PLAYLIST.length} TRACK${PLAYLIST.length === 1 ? "" : "S"}`;
    playlistItems.innerHTML = PLAYLIST.map((track, index) => `
      <li>
        <button class="playlist-track ${index === currentIndex ? "current" : ""}" type="button" data-index="${index}">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <strong>${track.title}</strong>
        </button>
      </li>
    `).join("");
  }

  function loadTrack(index, autoplay = false) {
    if (!PLAYLIST.length) return;
    currentIndex = (index + PLAYLIST.length) % PLAYLIST.length;
    const track = PLAYLIST[currentIndex];
    audio.src = track.src;
    title.textContent = track.title;
    artist.textContent = track.artist || "Developers Playlist";
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    seekBar.value = 0;
    status.textContent = "READY TO PLAY";
    renderPlaylist();
    if (autoplay) playTrack();
  }

  async function playTrack() {
    if (!PLAYLIST.length) return;
    try {
      await audio.play();
    } catch (error) {
      status.textContent = "PLAYBACK UNAVAILABLE";
      console.warn("Playlist track could not be played:", error);
    }
  }

  function updatePlayState() {
    const playing = !audio.paused;
    player.classList.toggle("is-playing", playing);
    playBtn.textContent = playing ? "Ⅱ" : "▶";
    playBtn.setAttribute("aria-label", playing ? "Duraklat" : "Oynat");
    status.textContent = playing ? "NOW PLAYING" : "PAUSED";
  }

  function nextTrack() {
    if (!PLAYLIST.length) return;
    if (shuffle && PLAYLIST.length > 1) {
      let next = currentIndex;
      while (next === currentIndex) next = Math.floor(Math.random() * PLAYLIST.length);
      loadTrack(next, true);
      return;
    }
    if (currentIndex === PLAYLIST.length - 1 && repeatMode === 0) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }
    loadTrack(currentIndex + 1, true);
  }

  playBtn.addEventListener("click", () => audio.paused ? playTrack() : audio.pause());
  previousBtn.addEventListener("click", () => {
    if (audio.currentTime > 3) audio.currentTime = 0;
    else loadTrack(currentIndex - 1, true);
  });
  nextBtn.addEventListener("click", nextTrack);

  shuffleBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleBtn.classList.toggle("active", shuffle);
    shuffleBtn.setAttribute("aria-pressed", String(shuffle));
  });

  repeatBtn.addEventListener("click", () => {
    repeatMode = (repeatMode + 1) % 3;
    repeatBtn.classList.toggle("active", repeatMode !== 0);
    repeatBtn.textContent = repeatMode === 2 ? "↻¹" : "↻";
    repeatBtn.title = ["Tekrar: kapalı", "Tümünü tekrarla", "Bu parçayı tekrarla"][repeatMode];
    repeatBtn.setAttribute("aria-label", repeatBtn.title);
  });

  playlistToggle.addEventListener("click", () => {
    const open = playlistPanel.hidden;
    playlistPanel.hidden = !open;
    playlistToggle.setAttribute("aria-expanded", String(open));
  });

  playlistItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (button) loadTrack(Number(button.dataset.index), true);
  });

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    if (!isSeeking) seekBar.value = audio.duration ? (audio.currentTime / audio.duration) * 1000 : 0;
    currentTime.textContent = formatTime(audio.currentTime);
  });
  seekBar.addEventListener("input", () => { isSeeking = true; });
  seekBar.addEventListener("change", () => {
    if (audio.duration) audio.currentTime = (Number(seekBar.value) / 1000) * audio.duration;
    isSeeking = false;
  });
  volumeBar.addEventListener("input", () => { audio.volume = Number(volumeBar.value); });
  audio.volume = Number(volumeBar.value);
  audio.addEventListener("play", updatePlayState);
  audio.addEventListener("pause", updatePlayState);
  audio.addEventListener("ended", () => {
    if (repeatMode === 2) {
      audio.currentTime = 0;
      playTrack();
    } else if (currentIndex < PLAYLIST.length - 1 || repeatMode === 1 || shuffle) {
      nextTrack();
    } else {
      updatePlayState();
      status.textContent = "PLAYLIST ENDED";
    }
  });
  audio.addEventListener("error", () => {
    status.textContent = "FILE NOT FOUND";
  });

  renderPlaylist();
  loadTrack(0);
})();
