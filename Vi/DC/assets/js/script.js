
/* ================================= */
/* HEADER POPUPS */
/* ================================= */

const contactButton = document.getElementById("contactButton");
const contactPopup = document.getElementById("contactPopup");

const menuButton = document.getElementById("menuButton");
const menuPopup = document.getElementById("menuPopup");

/* CONTACT + MENU */

if (contactButton && contactPopup && menuButton && menuPopup) {

  contactButton.addEventListener("click", function (event) {
    event.stopPropagation();

    const isOpen = contactPopup.classList.toggle("active");

    contactButton.setAttribute("aria-expanded", isOpen);

    menuPopup.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
  });

  menuButton.addEventListener("click", function (event) {
    event.stopPropagation();

    const isOpen = menuPopup.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    contactPopup.classList.remove("active");
    contactButton.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", function (event) {

    if (!event.target.closest(".contact-area")) {
      contactPopup.classList.remove("active");
      contactButton.setAttribute("aria-expanded", "false");
    }

    if (!event.target.closest(".menu-area")) {
      menuPopup.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
    }

  });

}


/* ================================= */
/* MAIN CUT CAROUSEL */
/* ================================= */

const maincutSection = document.querySelector(".maincut-section");

if (maincutSection) {
  const slides = maincutSection.querySelectorAll(".carousel-slide");
  const prev = maincutSection.querySelector(".maincut-arrows .prev");
  const next = maincutSection.querySelector(".maincut-arrows .next");

  let currentIndex = 0;

  function showMainCut(index) {
    slides[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");
  }

  if (slides.length > 0 && prev && next) {
    prev.addEventListener("click", function () {
      showMainCut(currentIndex - 1);
    });

    next.addEventListener("click", function () {
      showMainCut(currentIndex + 1);
    });
  } else {
    console.error("Main Cut: 이미지 또는 화살표를 찾을 수 없습니다.");
  }
}



/* ================================= */
/* CONCEPT / PLOT CAROUSEL */
/* ================================= */

const conceptSection = document.querySelector(".concept-section");

if (conceptSection) {

  const conceptLayout = conceptSection.querySelector(".concept-layout");

  if (conceptLayout) {

    const images = conceptLayout.querySelectorAll(".concept-image");
    const descriptions = conceptLayout.querySelectorAll(".concept-description");

    const prevButton = conceptSection.querySelector(".concept-arrow.prev");
    const nextButton = conceptSection.querySelector(".concept-arrow.next");

    let currentIndex = 0;

    function changeConcept(index) {

      images[currentIndex].classList.remove("active");
      descriptions[currentIndex].classList.remove("active");

      currentIndex = (index + images.length) % images.length;

      images[currentIndex].classList.add("active");
      descriptions[currentIndex].classList.add("active");
    }

    if (
      images.length > 0 &&
      images.length === descriptions.length &&
      prevButton &&
      nextButton
    ) {

      prevButton.addEventListener("click", function () {
        changeConcept(currentIndex - 1);
      });

      nextButton.addEventListener("click", function () {
        changeConcept(currentIndex + 1);
      });

    } else {
      console.error("Concept 연결 오류");
    }

  }

}

