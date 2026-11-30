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