
const menuTriggers = document.querySelectorAll('.menu-icon');
const menuBall = document.querySelector('img.menu-icon');
const menuList = document.querySelector('.menu-ls');
const menuContent = document.querySelector('.menu-ls ul');
const pikachuImg = document.querySelector('.hi-pikachu');
const menuLinks = document.querySelectorAll('.menu-ls ul li a');

let isOpen = false;
let menuTimer = null;

function setMenuState(open) {
    isOpen = open;
    if (menuTimer) clearTimeout(menuTimer);
    if (menuBall) {
        menuBall.style.transform = isOpen ? 'rotate(360deg)' : 'rotate(0deg)';
    }

    if (isOpen) {
        menuList.classList.add('menu-open');
        menuTimer = setTimeout(() => {
            menuContent.style.opacity = '1';
            pikachuImg.style.opacity = '1';
        }, 400);
    } else {
        menuContent.style.opacity = '0';
        pikachuImg.style.opacity = '0';
        menuTimer = setTimeout(() => {
            menuList.classList.remove('menu-open');
        }, 250);
    }
}

menuTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => setMenuState(!isOpen));
});

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (isOpen) setMenuState(false);
    });
});


/* =======================================================scrol effect========================================================================= */

AOS.init({
  duration: 800,
  once: false,
  easing: 'ease-in-out',
  offset: 80,
  useClassNames: true,      // Adds `aos-animate` class
  animatedClassName: 'aos-animate'
});


// open msg
document.addEventListener('DOMContentLoaded', function () {
  const spots = document.querySelectorAll('.click-spot');

  spots.forEach(spot => {
    spot.addEventListener('click', function (e) {
      // Prevent reopening if it's already open
      if (spot.classList.contains('open')) return;

      // Close all others
      spots.forEach(s => {
        s.classList.remove('open');
        const existingBtn = s.querySelector('.close-btn');
        if (existingBtn) existingBtn.remove();
      });

      // Open current
      spot.classList.add('open');

      // Add close button
      const closeBtn = document.createElement('button');
      closeBtn.textContent = '×';
      closeBtn.className = 'close-btn';

      // 🛠 Stop propagation here
      closeBtn.addEventListener('click', function (event) {
        event.stopPropagation(); // Prevent click from triggering spot click
        spot.classList.remove('open');
        closeBtn.remove();
      });

      spot.appendChild(closeBtn);
    });
  });
});

// =========card