
const menuIcon = document.querySelector('.menu-icon');
const menuList = document.querySelector('.menu-ls');
const menuContent = document.querySelector('.menu-ls ul');
const pikachuImg = document.querySelector('.hi-pikachu');

let isOpen = false;

menuIcon.addEventListener('click', () => {
    // Rotate icon
    menuIcon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(360deg)';

    if (!isOpen) {
        // Slide down the menu
        menuList.classList.add('menu-open');

        // After sliding down, show the content
        setTimeout(() => {
            menuContent.style.opacity = '1';
            pikachuImg.style.opacity = '1';
        }, 2000); // Delay matches the menu slide time
    } else {
        // Hide content first
        menuContent.style.opacity = '0';
        pikachuImg.style.opacity = '0';

        // Then slide up the menu after fade out
        setTimeout(() => {
            menuList.classList.remove('menu-open');
        }, 1000); // Matches the fade-out duration
    }

    isOpen = !isOpen;
});


/* =======================================================scrol effect========================================================================= */

AOS.init({
  duration: 800,
  once: false,
  easing: 'ease-in-out',
  offset: 100,
  useClassNames: true,      // Adds `aos-animate` class
  animatedClassName: 'aos-animate'
});

AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: false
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