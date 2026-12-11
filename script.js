'use strict';

const pages = Array.from(document.querySelectorAll('.page'));
const heartLayer = document.querySelector('.hearts');
const heartCharacters = ['❤️', '💗', '💕', '💖', '💞', '♡'];

function showPage(number) {
  const target = document.getElementById(`page-${number}`);
  if (!target) return;

  pages.forEach((page) => {
    page.classList.toggle('active', page === target);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (number === 4 || number === 5) {
    burstHearts(number === 5 ? 26 : 18);
  }
}

document.querySelectorAll('[data-next]').forEach((button) => {
  button.addEventListener('click', () => {
    const nextPage = Number(button.dataset.next);
    if (Number.isInteger(nextPage)) showPage(nextPage);
  });
});

function makeHeart() {
  if (!heartLayer) return;

  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.textContent = heartCharacters[Math.floor(Math.random() * heartCharacters.length)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${14 + Math.random() * 22}px`;

  const duration = 7 + Math.random() * 8;
  heart.style.animationDuration = `${duration}s`;
  heartLayer.appendChild(heart);

  window.setTimeout(() => heart.remove(), duration * 1000);
}

function burstHearts(amount = 12) {
  for (let i = 0; i < amount; i += 1) {
    window.setTimeout(makeHeart, i * 90);
  }
}

window.setInterval(makeHeart, 650);


/* Custom audio controls: start from 01:05 on the first play. */
const song = document.getElementById('love-song');
const playButton = document.querySelector('.play-toggle');
const backButton = document.querySelector('.skip-back');
const forwardButton = document.querySelector('.skip-forward');
const progress = document.querySelector('.audio-progress');
const currentLabel = document.querySelector('.current-time');
const durationLabel = document.querySelector('.duration');
let startedAtRequestedPoint = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function updatePlayer() {
  if (!song) return;
  const duration = song.duration || 0;
  currentLabel.textContent = formatTime(song.currentTime);
  durationLabel.textContent = duration ? formatTime(duration) : '--:--';
  progress.max = duration || 100;
  progress.value = song.currentTime || 0;
  playButton.textContent = song.paused ? '▶' : 'Ⅱ';
  playButton.setAttribute('aria-label', song.paused ? 'تشغيل الأغنية' : 'إيقاف مؤقت');
}

playButton?.addEventListener('click', async () => {
  if (!song) return;
  if (song.paused) {
    if (!startedAtRequestedPoint) {
      song.currentTime = Math.min(65, Math.max(0, (song.duration || 65) - 1));
      startedAtRequestedPoint = true;
    }
    try { await song.play(); } catch (error) {
      playButton.textContent = '▶';
    }
  } else {
    song.pause();
  }
  updatePlayer();
});

backButton?.addEventListener('click', () => {
  if (song) song.currentTime = Math.max(0, song.currentTime - 10);
});
forwardButton?.addEventListener('click', () => {
  if (song) song.currentTime = Math.min(song.duration || Infinity, song.currentTime + 10);
});
progress?.addEventListener('input', () => {
  if (song) song.currentTime = Number(progress.value);
});
song?.addEventListener('loadedmetadata', updatePlayer);
song?.addEventListener('timeupdate', updatePlayer);
song?.addEventListener('play', updatePlayer);
song?.addEventListener('pause', updatePlayer);
song?.addEventListener('ended', updatePlayer);
