// Simple Website Music Player by 3kh0 - credits to 3kh0
// https://github.com/3kh0/simple-music-player
//
// Track list lives in music/playlist.js and must load first.
// Each entry: { title, src, cover }.

const songs = Array.isArray(window.music_playlist) ? window.music_playlist : [];

let currentSong = 0;

// local files resolve under ./music/, absolute URLs are used as-is
function songSrc(song) {
  return /^https?:\/\//i.test(song.src) ? song.src : `./music/${song.src}`;
}

function initMusic() {
  const audio = document.getElementById("music-src");
  const play = document.getElementById("music");
  const skip = document.getElementById("music-skip");
  const info = document.getElementById("music-info");
  const art = document.getElementById("music-cover");

  currentSong = Math.floor(Math.random() * songs.length);

  function updateart() {
    const cover = songs[currentSong].cover;
    if (cover) {
      art.src = cover;
      art.style.display = "block";
    } else {
      art.style.display = "none";
    }
  }

  function music() {
    if (audio.paused) {
      audio.play();
      play.classList.add("paused");
      skip.style.display = "block";
      info.textContent = songs[currentSong].title;
      updateart();
    } else {
      audio.pause();
      play.classList.remove("paused");
      skip.style.display = "none";
      info.textContent = "";
      art.style.display = "none";
    }
  }

  function musicSkip() {
    currentSong = (currentSong + 1) % songs.length;
    audio.src = songSrc(songs[currentSong]);
    audio.play();
    play.classList.add("paused");
    skip.style.display = "block";
    info.textContent = songs[currentSong].title;
    updateart();
  }

  function musicEnd() {
    musicSkip();
  }

  // init first source
  audio.src = songSrc(songs[currentSong]);
  art.style.display = "none";

  play.addEventListener("click", music);
  skip.addEventListener("click", musicSkip);
  audio.volume = 0.5;
  audio.addEventListener("ended", musicEnd);
}

// music player
if (songs.length > 0) {
  initMusic();
} else {
  const box = document.getElementById("music-box");
  if (box) box.style.display = "none";
}
