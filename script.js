const audio = document.getElementById("audio");
const vinylImg = document.getElementById("vinylImg");
const songList = document.getElementById("songList");
const membersDiv = document.getElementById("members");
const vinyl = document.getElementById("vinyl");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
let selectedMemberIndex = null;

/* MEMBERS */
const members = [
  { name: "RM", img: "images/RM.png", color: "#b0b0b0" },
  { name: "Jin", img: "images/Jin.png", color: "#ff4fa3" },
  { name: "Suga", img: "images/Suga.png", color: "#e0e0e0" },
  { name: "J-Hope", img: "images/J-Hope.png", color: "#f5f5f5" },
  { name: "Jimin", img: "images/Jimin.png", color: "#7b1fa2" },
  { name: "V", img: "images/V.png", color: "#d50000" },
  { name: "JK", img: "images/Jungkook.png", color: "#6a1b9a" }
];

/* SONGS */
const songs = [
  { title: "Body to Body", src: "songs/Body to Body.mp3", member: 0 },
  { title: "Hooligan", src: "songs/Hooligan.mp3", member: 1 },
  { title: "Aliens", src: "songs/Aliens.mp3", member: 2 },
  { title: "FYA", src: "songs/FYA.mp3", member: 3 },
  { title: "2.0", src: "songs/2.0.mp3", member: 4 },
  { title: "No. 29", src: "songs/No. 29.mp3", member: 5 },
  { title: "SWIM", src: "songs/SWIM.mp3", member: 6 },

  // repeat cycle
  { title: "Merry Go Round", src: "songs/Merry Go Round.mp3", member: 0 },
  { title: "NORMAL", src: "songs/NORMAL.mp3", member: 1 },
  { title: "Like Animals", src: "songs/Like Animals.mp3", member: 2 },
  { title: "they don't know 'bout us", src: "songs/they dont know bout us.mp3", member: 3 },
  { title: "One More Night", src: "songs/One More Night.mp3", member: 4 },
  { title: "Please", src: "songs/Please.mp3", member: 5 },
  { title: "Into the Sun", src: "songs/Into the Sun.mp3", member: 6 }
];

function refreshIcons() {
  lucide.createIcons();
}

function applyTheme(member) {
  document.body.style.background = `
    radial-gradient(circle at center, ${member.color}22, transparent 70%),
    #f4f4f4
  `;
}

/* LOAD SONG LIST */
let currentIndex = null;

/* RENDER TRACKS */
songs.forEach((song, i) => {
  const li = document.createElement("li");
  li.className = "track";

  li.innerHTML = `
    <button class="play-btn" onclick="toggleSong(${i}, this)">▶</button>
    <span class="track-num">${String(i+1).padStart(2, "0")}</span>
    <span class="track-name">${song.title}</span>
  `;

  songList.appendChild(li);
});

/* TOGGLE PLAY */
function toggleSong(index, btn) {
  const allTracks = document.querySelectorAll(".track");

  const song = songs[index];
  const memberIndex = selectedMemberIndex !== null ? selectedMemberIndex : 0;
  const selectedMember = members[memberIndex];

  // update footer
  trackTitle.textContent = song.title;
  trackArtist.textContent = selectedMember ? selectedMember.name + " • Arirang" : " • Arirang";

  if (selectedMember) {
  vinylImg.src = selectedMember.img;
}
  if (currentIndex === index && !audio.paused) {
    audio.pause();
    vinyl.style.animationPlayState = "paused";

    btn.innerHTML = "▶";   // ✅ when paused   // 🔥 reset clicked button
    refreshIcons();
    allTracks[index].classList.remove("active");
    currentIndex = null;
    return;
  }



 // reset all
allTracks.forEach((t) => {
  t.classList.remove("active");
  t.querySelector(".play-btn").innerHTML = "▶";
});

// play new song
audio.src = song.src;
audio.play();

vinyl.style.animationPlayState = "running";

// highlight track
allTracks[index].classList.add("active");

// 🔥 THIS LINE WAS MISSING
btn.innerHTML = "⏸";   // <-- change clicked button

// update main play button
document.getElementById("playBtn").innerHTML = `<i data-lucide="circle-pause"></i>`;
refreshIcons();

currentIndex = index;
 
}

vinyl.classList.add("change");

setTimeout(() => {
  vinyl.classList.remove("change");
  setTimeout(() => vinyl.classList.remove("change"), 200);
}, 200);

/* LOAD MEMBERS */
members.forEach((m, i) => {
  const div = document.createElement("div");
  div.className = "member";

  div.innerHTML = `<img src="${m.img}">`;

div.onclick = () => {
  selectedMemberIndex = i;

  // change vinyl
  vinylImg.src = m.img;

  // theme
  applyTheme(m);

  // highlight
  document.querySelectorAll(".member").forEach(el => el.classList.remove("active"));
  div.classList.add("active");

  // update footer
  trackArtist.textContent = m.name + " • Arirang";

  // 🔥 NEW LOGIC
  if (currentIndex === null) {
    // no song yet → start first song
    toggleSong(0, songList.children[0].querySelector("button"));
  }
};

  membersDiv.appendChild(div);
});


document.querySelectorAll(".member").forEach(m => m.classList.remove("active"));

/* PLAY FUNCTION */
function playSong(index) {
  toggleSong(index, songList.children[index].querySelector("button"));
}

audio.onplay = () => {
  vinyl.style.animationPlayState = "running";
};

/* STOP ARM WHEN PAUSE */
audio.onpause = () => {
  vinyl.style.animationPlayState = "paused";
};

audio.onended = () => {

  console.log("Play mode:", playMode);

  if (playMode === "repeat-one") {
    audio.currentTime = 0;
    audio.play();
  }

  else if (playMode === "shuffle") {
    let random;
    do {
      random = Math.floor(Math.random() * songs.length);
    } while (random === currentIndex);

    toggleSong(random, songList.children[random].querySelector("button"));
  }

  else {
    nextSong();
  }
};
function togglePlay() {
  const btn = document.getElementById("playBtn");

  // 🔥 if nothing selected
  if (currentIndex === null) {

    if (selectedMemberIndex === null) {
      selectedMemberIndex = 0;

      const firstMember = members[0];
      vinylImg.src = firstMember.img;
      applyTheme(firstMember);

      document.querySelectorAll(".member").forEach(el => el.classList.remove("active"));
      document.querySelectorAll(".member")[0].classList.add("active");
    }

    toggleSong(0, songList.children[0].querySelector("button"));
    return;
  }

  const currentBtn = songList.children[currentIndex].querySelector(".play-btn");

  if (audio.paused) {
    audio.play();
    btn.innerHTML = `<i data-lucide="circle-pause"></i>`;
    currentBtn.innerHTML = "⏸";
  } else {
    audio.pause();
    btn.innerHTML = `<i data-lucide="circle-play"></i>`;
    currentBtn.innerHTML = "▶";
  }

  refreshIcons();
}

function nextSong() {
  if (currentIndex === null) return;

  // 🔥 if shuffle mode
  if (playMode === "shuffle") {
    let random;
    do {
      random = Math.floor(Math.random() * songs.length);
    } while (random === currentIndex);

    toggleSong(random, songList.children[random].querySelector("button"));
    return;
  }

  // normal next
  let next = (currentIndex + 1) % songs.length;
  toggleSong(next, songList.children[next].querySelector("button"));
}

function prevSong() {
  if (currentIndex === null) return;

  let prev = (currentIndex - 1 + songs.length) % songs.length;
  toggleSong(prev, songList.children[prev].querySelector("button"));
}

let playMode = "repeat"; 
// values: "repeat", "repeat-one", "shuffle"
let mode = 0; // 0 = repeat all, 1 = repeat one, 2 = shuffle

function cycleMode() {
  mode = (mode + 1) % 3;

  const btn = document.getElementById("modeBtn");

  if (mode === 0) {
    playMode = "repeat";         // 🔥 add this
    btn.innerHTML = `<i data-lucide="repeat"></i>`;
  } 
  else if (mode === 1) {
    playMode = "repeat-one";     // 🔥 add this
    btn.innerHTML = `<i data-lucide="repeat-1"></i>`;
  } 
  else {
    playMode = "shuffle";        // 🔥 add this
    btn.innerHTML = `<i data-lucide="shuffle"></i>`;
  }

  refreshIcons();
}

function refreshPage() {
  location.reload();
}

refreshIcons();