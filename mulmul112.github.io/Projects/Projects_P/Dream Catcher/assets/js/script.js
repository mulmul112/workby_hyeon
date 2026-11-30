
(function () {
  let paused = false;
  let resumeTimer;
  let lastTime = 0;

  const speed = 15;
  const delay = 100;

  function pauseScroll() {
    paused = true;
    clearTimeout(resumeTimer);
  }

  function resumeScroll() {
    clearTimeout(resumeTimer);

    resumeTimer = setTimeout(() => {
      paused = false;
      lastTime = 0;
    }, delay);
  }

  // 마우스 휠 조작
  window.addEventListener("wheel", () => {
    pauseScroll();
    resumeScroll();
  }, { passive: true });

  // 스크롤바 드래그
  window.addEventListener("pointerdown", pauseScroll);
  window.addEventListener("pointerup", resumeScroll);
  window.addEventListener("pointercancel", resumeScroll);

  // 키보드 조작
  window.addEventListener("keydown", (event) => {
    const keys = [
      "ArrowUp", "ArrowDown",
      "PageUp", "PageDown",
      "Home", "End", " "
    ];

    if (keys.includes(event.key)) {
      pauseScroll();
      resumeScroll();
    }
  });

  function animate(time) {
    if (!lastTime) lastTime = time;

    const delta = Math.min(time - lastTime, 50);
    lastTime = time;

    if (!paused) {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (window.scrollY < maxScroll) {
        window.scrollBy(0, speed * delta / 1000);
      }
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();   



// =================================
// ABOUT / WORLD CONCEPT 메뉴
// =================================

const infoButtons = document.querySelectorAll(".info-button");
const infoPanels = document.querySelectorAll(".info-panel");

infoButtons.forEach(button => {

  button.addEventListener("click", function () {

    const targetId = this.dataset.panel;
    const targetPanel = document.getElementById(targetId);

    // 이미 열린 메뉴를 다시 누르면 닫기
    const isOpen = targetPanel.classList.contains("active");

    // 모든 패널 닫기
    infoPanels.forEach(panel => {
      panel.classList.remove("active");
    });

    // 모든 버튼 초기화
    infoButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    // 닫혀 있던 메뉴라면 선택한 메뉴만 열기
    if (!isOpen) {
      targetPanel.classList.add("active");
      this.classList.add("active");
    }

  });

});