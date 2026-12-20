const Audio1 = new Audio('media/SimplyLucky_Character_Reel.mp3');
const Audio2 = new Audio('media/Lucky VG Reel.mp3');
const Audio3 = new Audio('media/Lucky_Singing_Reel.mp3');
const Audio4 = new Audio('media/NENE MALO.mp3');
const AudioCOCK = new Audio('media/CockSongLmaoLmaoLmaoLmaoLmao.mp3')

const trackList = [Audio1, Audio2, Audio3, Audio4, AudioCOCK];
const nameList = ['Character Reel', 'VG Reel', 'Singing Reel', 'That one', "Ehhh, what's up COCK?!???"];

function curSec() {
    return currentTrack?.currentTime ?? 0;
}
function totSec() {
    return currentTrack?.duration ?? 0;
}
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

const whaaat = document.getElementById('what');
const pemis = [document.getElementById('one'), document.getElementById('two'), document.getElementById('three'), document.getElementById('four')]
const cock = document.getElementById('cock');
const curr = document.getElementById('cur');
const sas = document.getElementById('sas');

let currentTrack = null;

function anything() {
  return trackList.some((track) => !track.paused && !track.ended);
}

trackList.forEach((track) => {
  track.addEventListener('play', updateStatus);
  track.addEventListener('pause', updateStatus);
  track.addEventListener('ended', updateStatus);
});

function updateStatus() {
  if (!anything()) {
    whaaat.textContent = "Nothing";
  }
}

function stopGlowing () {
    pemis.forEach((card) => {
        card.style.backgroundColor = '#AFAFAF';
        card.style.boxShadow = 'none';
    });
}

pemis.forEach((element, index) => {
  element.addEventListener('click', () => {
    const selected = trackList[index];

    stopGlowing();

    if (currentTrack === selected && !selected.paused) {
      selected.pause();
      return;
    }

    if (currentTrack) {
      currentTrack.pause();
      currentTrack.currentTime = 0;
    }

    currentTrack = selected;
    currentTrack.play();
    element.style.backgroundColor = '#FFFFFF';
    element.style.boxShadow = '0px 0px 6px #FFFFFF';
    whaaat.textContent = nameList[index];
  });
});

cock.addEventListener('click', cockk);

function cockk() {
    stopGlowing();
    
    if (!anything) {
    trackList[4].pause();
    } else {
    stopAll();
    trackList[4].play();
    currentTrack = trackList[4];
    whaaat.textContent = nameList[4];
    }
}

function stopAll() {
    trackList.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
    });
}

function updateLoop() {
    if (!anything()) {
        whaaat.textContent = 'Nothing';
        sas.value = 0;
        sas.disabled = true;
    } else {
        sas.max = totSec();
        sas.value = curSec();
        sas.disabled = false
    }
    curr.textContent = `(${formatTime(curSec())} / ${formatTime(totSec())})`;
    requestAnimationFrame(updateLoop);
}

updateLoop();