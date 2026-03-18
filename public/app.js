import { DotLottie } from "https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web/+esm";






document.addEventListener('DOMContentLoaded', () => {

    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

});

document.addEventListener("DOMContentLoaded", () => {

  const canvas = document.getElementById("canvas");

  const animation = new DotLottie({
    autoplay: true,
    loop: true,
    canvas: canvas,
    src: "https://lottie.host/4db68bbd-31f6-4cd8-84eb-189de081159a/IGmMCqhzpt.lottie",
  });


  });

  setTimeout(() => {

    document.getElementById("loader").style.display = "none";
    document.getElementById("main-content").style.display = "block";

  }, 2000);








