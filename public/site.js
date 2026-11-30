// Background dot field that ripples toward the cursor, plus scroll-in reveals.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

  const canvas = document.getElementById("field");
  const context = canvas.getContext("2d");
  const SPACING = 28;
  const INFLUENCE_RADIUS = 160;
  const pointer = { x: -9999, y: -9999 };
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(time) {
    context.clearRect(0, 0, width, height);
    for (let x = SPACING / 2; x < width; x += SPACING) {
      for (let y = SPACING / 2; y < height; y += SPACING) {
        const wave = Math.sin(x * 0.012 + time * 0.0006) * Math.cos(y * 0.014 + time * 0.0004);
        const distance = Math.hypot(x - pointer.x, y - pointer.y);
        const pull = Math.max(0, 1 - distance / INFLUENCE_RADIUS);
        const radius = 0.7 + (wave + 1) * 0.45 + pull * 2.2;
        context.fillStyle = pull > 0 ? `rgba(255,106,61,${0.25 + pull * 0.75})` : `rgba(236,232,225,${0.12 + (wave + 1) * 0.1})`;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  resize();
  requestAnimationFrame(draw);
})();
