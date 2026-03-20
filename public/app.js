import { DotLottie } from "https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web/+esm";

const SOUND_PATHS = {
  load: "/sounds/loading.mp3",
  create: "/sounds/Create.mp3",
  delete: "/sounds/delete.mp3",
};

const soundCache = new Map();

function getSound(name) {
  if (!SOUND_PATHS[name]) {
    return null;
  }

  if (!soundCache.has(name)) {
    const audio = new Audio(SOUND_PATHS[name]);
    audio.preload = "auto";
    soundCache.set(name, audio);
  }

  return soundCache.get(name);
}

function playSound(name, volume = 0.6) {
  const audio = getSound(name);

  if (!audio) {
    return;
  }

  audio.pause();
  audio.currentTime = 0;
  audio.volume = volume;

  const playPromise = audio.play();
  if (playPromise) {
    playPromise.catch(() => {
      // Browsers can block autoplay until the user interacts with the page.
    });
  }
}

function queueSound(name) {
  sessionStorage.setItem("pendingSound", name);
}

function playPendingSound() {
  const pendingSound = sessionStorage.getItem("pendingSound");

  if (!pendingSound || !SOUND_PATHS[pendingSound]) {
    return;
  }

  sessionStorage.removeItem("pendingSound");
  setTimeout(() => playSound(pendingSound, 0.75), 150);
}

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      sidebar.classList.toggle("active");
      overlay.classList.toggle("active");
    });

    overlay.addEventListener("click", () => {
      hamburger.classList.remove("active");
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
    });
  }

  document.querySelectorAll("[data-sound-submit]").forEach((form) => {
    form.addEventListener("submit", () => {
      queueSound(form.dataset.soundSubmit);
    });
  });

  document.querySelectorAll("[data-sound-click]").forEach((element) => {
    element.addEventListener("click", () => {
      queueSound(element.dataset.soundClick);
    });
  });

  Object.keys(SOUND_PATHS).forEach(getSound);
  playPendingSound();

  const canvas = document.getElementById("canvas");
  if (canvas) {
    new DotLottie({
      autoplay: true,
      loop: true,
      canvas,
      src: "https://lottie.host/4db68bbd-31f6-4cd8-84eb-189de081159a/IGmMCqhzpt.lottie",
    });
  }

  const loader = document.getElementById("loader");
  const mainContent = document.getElementById("main-content");

  if (loader && mainContent) {
    setTimeout(() => {
      loader.style.display = "none";
      mainContent.style.display = "block";
    }, 2000);
  }
});
