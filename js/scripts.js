  document.addEventListener('DOMContentLoaded', () => {
      const track = document.querySelector('.slide-track');

      const originalCount = track.children.length;

      const secondsPerLogo = 1.0; //alterar a velocidade do slide
      const durationSeconds = originalCount * secondsPerLogo;

      track.innerHTML = track.innerHTML + track.innerHTML;
      document.documentElement.style.setProperty('--duration', durationSeconds + 's');
  });

  const mobileMenu = document.getElementById("mobileMenu");
  const hamburger = document.querySelector(".mobile-hamburger");

  function toggleMobileMenu() {
      mobileMenu.classList.toggle("show");
  }

  // Fecha o menu se clicar fora
  document.addEventListener("click", function(event) {
      const isClickInsideMenu = mobileMenu.contains(event.target);
      const isClickOnHamburger = hamburger.contains(event.target);

      if (!isClickInsideMenu && !isClickOnHamburger) {
          mobileMenu.classList.remove("show");
      }
  });