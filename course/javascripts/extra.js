document$.subscribe(function () {
  const progress = document.querySelector(".course-reading-progress");
  if (!progress) {
    const bar = document.createElement("div");
    bar.className = "course-reading-progress";
    document.body.appendChild(bar);
  }

  window.addEventListener("scroll", function () {
    const bar = document.querySelector(".course-reading-progress");
    if (!bar) return;

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0
      ? Math.min(100, (window.scrollY / scrollable) * 100)
      : 100;

    bar.style.width = `${percentage}%`;
  }, { passive: true });
});
