<script>

/* ================================= */
/* 1. 슬라이드쇼 */
/* ================================= */

(function() {
  const slideshow = document.querySelector('.slideshow');
  if (!slideshow) return;

  const slides = slideshow.querySelectorAll('.slide');
  if (slides.length === 0) return;

  let currentSlide = 0;

  setInterval(function() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 5000);
})();


/* ================================= */
/* 2. 팝업 열기 및 닫기 */
/* ================================= */

const popup = document.querySelector('#itemPopup');
const popupOpen = document.querySelector('.popup-open');

popupOpen.addEventListener('click', function(event) {
  event.stopPropagation();
  popup.classList.toggle('is-open');
});

popup.addEventListener('click', function(event) {
  event.stopPropagation();
});

document.addEventListener('click', function(event) {
  if (
    popup.classList.contains('is-open') &&
    !popup.contains(event.target) &&
    !popupOpen.contains(event.target)
  ) {
    popup.classList.remove('is-open');
  }
});


/* ================================= */
/* 3. Team / Project 목록 열기 */
/* ================================= */

document.querySelectorAll('.popup-group').forEach(function(group) {
  const mainButton = group.querySelector('.popup-option');
  const subList = group.querySelector('.sub-list');
  const arrow = group.querySelector('.arrow');

  mainButton.addEventListener('click', function(event) {
    event.stopPropagation();

    subList.hidden = !subList.hidden;
    arrow.textContent = subList.hidden ? '＋' : '－';
  });
});


/* ================================= */
/* 4. 하위 버튼 통합 페이지 이동 */
/* ================================= */

document.querySelectorAll('.sub-option[data-url]').forEach(function(button) {

  button.addEventListener('click', function(event) {

    event.stopPropagation();

    const targetUrl = button.dataset.url;

    if (targetUrl) {
      window.location.href = targetUrl;
    }

  });

});