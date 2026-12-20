
/* ================================= */
/* HEADER POPUP */
/* ================================= */

const contactButton = document.getElementById("contactButton");
const contactPopup = document.getElementById("contactPopup");

const menuButton = document.getElementById("menuButton");
const menuPopup = document.getElementById("menuPopup");

const projectButton = document.querySelector(".project-title");
const projectSubmenu = document.querySelector(".project-submenu");


/* CONTACT */

if (contactButton && contactPopup) {
  contactButton.addEventListener("click", function () {
    const isOpen = contactPopup.classList.toggle("active");
    contactButton.setAttribute("aria-expanded", isOpen);
  });
}


/* MENU */

if (menuButton && menuPopup) {
  menuButton.addEventListener("click", function () {
    const isOpen = menuPopup.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    if (!isOpen && projectSubmenu) {
      projectSubmenu.classList.remove("active");

      if (projectButton) {
        projectButton.setAttribute("aria-expanded", "false");
      }
    }
  });
}


/* VIDEO PROJECT */

if (projectButton && projectSubmenu) {
  projectButton.addEventListener("click", function () {
    const isOpen = projectSubmenu.classList.toggle("active");
    projectButton.setAttribute("aria-expanded", isOpen);
  });
}


/* OUTSIDE CLICK */

document.addEventListener("click", function (event) {

  if (!event.target.closest(".contact-area")) {
    if (contactPopup) contactPopup.classList.remove("active");
    if (contactButton) {
      contactButton.setAttribute("aria-expanded", "false");
    }
  }

  if (!event.target.closest(".menu-area")) {
    if (menuPopup) menuPopup.classList.remove("active");
    if (projectSubmenu) projectSubmenu.classList.remove("active");

    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
    }

    if (projectButton) {
      projectButton.setAttribute("aria-expanded", "false");
    }
  }

});


/* ================================= */
/* ILLUSTRATION IMAGE OVERLAY */
/* ================================= */

const illustrationItems = Array.from(
  document.querySelectorAll(".illustration-item")
);

const imageOverlay = document.getElementById("imageOverlay");
const overlayImage = document.getElementById("overlayImage");

const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

let currentImageIndex = 0;


/* SHOW IMAGE */

function showIllustration(index) {
  if (!illustrationItems.length) return;

  currentImageIndex =
    (index + illustrationItems.length) % illustrationItems.length;

  const thumbnail = illustrationItems[currentImageIndex].querySelector("img");

  if (!thumbnail) return;

  overlayImage.src = thumbnail.src;
  overlayImage.alt = thumbnail.alt;

  imageOverlay.classList.add("active");
}


/* OPEN IMAGE */

illustrationItems.forEach(function (item, index) {
  item.addEventListener("click", function () {
    showIllustration(index);
  });
});


/* PREVIOUS IMAGE */

if (prevImage) {
  prevImage.addEventListener("click", function (event) {
    event.stopPropagation();
    showIllustration(currentImageIndex - 1);
  });
}


/* NEXT IMAGE */

if (nextImage) {
  nextImage.addEventListener("click", function (event) {
    event.stopPropagation();
    showIllustration(currentImageIndex + 1);
  });
}


/* CLOSE IMAGE */

if (imageOverlay) {
  imageOverlay.addEventListener("click", function (event) {
    if (event.target === imageOverlay) {
      imageOverlay.classList.remove("active");
      overlayImage.src = "";
    }
  });
}


/* IMAGE CLICK */

if (overlayImage) {
  overlayImage.addEventListener("click", function (event) {
    event.stopPropagation();
  });
}


/* ESC KEY */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && imageOverlay) {
    imageOverlay.classList.remove("active");
    overlayImage.src = "";
  }
});