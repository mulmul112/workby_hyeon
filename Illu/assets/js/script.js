
/* ================================= */
/* HEADER POPUP */
/* ================================= */

const contactButton = document.getElementById("contactButton");
const contactPopup = document.getElementById("contactPopup");

const menuButton = document.getElementById("menuButton");
const menuPopup = document.getElementById("menuPopup");

const projectButton = document.getElementById("projectButton");
const projectSubmenu = document.getElementById("projectSubmenu");


/* CONTACT */

contactButton.addEventListener("click", function () {

  const isOpen = contactPopup.classList.toggle("active");

  contactButton.setAttribute("aria-expanded", isOpen);

});


/* MENU */

menuButton.addEventListener("click", function () {

  const isOpen = menuPopup.classList.toggle("active");

  menuButton.setAttribute("aria-expanded", isOpen);

  if (!isOpen) {
    projectSubmenu.classList.remove("active");
    projectButton.setAttribute("aria-expanded", "false");
  }

});


/* VIDEO PROJECT */

projectButton.addEventListener("click", function () {

  const isOpen = projectSubmenu.classList.toggle("active");

  projectButton.setAttribute("aria-expanded", isOpen);

});


/* OUTSIDE CLICK */

document.addEventListener("click", function (event) {

  if (!event.target.closest(".contact-area")) {

    contactPopup.classList.remove("active");
    contactButton.setAttribute("aria-expanded", "false");

  }

  if (!event.target.closest(".menu-area")) {

    menuPopup.classList.remove("active");
    projectSubmenu.classList.remove("active");

    menuButton.setAttribute("aria-expanded", "false");
    projectButton.setAttribute("aria-expanded", "false");

  }

});


/* VIDEO PROJECT */

if (projectButton && projectSubmenu) {

  projectButton.addEventListener("click", function () {

    const isOpen = projectSubmenu.classList.toggle("active");

    projectButton.setAttribute("aria-expanded", isOpen);

  });

}




/* ================================= */
/* ILLUSTRATION IMAGE OVERLAY */
/* ================================= */

const illustrationItems =
  document.querySelectorAll(".illustration-item");

const imageOverlay =
  document.getElementById("imageOverlay");

const overlayImage =
  document.getElementById("overlayImage");


/* OPEN IMAGE */

illustrationItems.forEach(function (item) {

  item.addEventListener("click", function () {

    const thumbnail = item.querySelector("img");

    if (!thumbnail || !imageOverlay || !overlayImage) {
      return;
    }

    overlayImage.src = thumbnail.src;
    overlayImage.alt = thumbnail.alt;

    imageOverlay.classList.add("active");

  });

});


/* CLOSE IMAGE */

if (imageOverlay && overlayImage) {

  imageOverlay.addEventListener("click", function () {

    imageOverlay.classList.remove("active");

    overlayImage.src = "";

  });


  /* IMAGE CLICK DOES NOT CLOSE OVERLAY */

  overlayImage.addEventListener("click", function (event) {

    event.stopPropagation();

  });

}
