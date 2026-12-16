import { animate, inView } from "https://cdn.jsdelivr.net/npm/motion@15.0.3/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const gentleEase = [0.22, 1, 0.36, 1];
  const playfulEase = [0.175, 0.885, 0.32, 1.275];

  // Page entrance: the logo leads, then the title and movie settle in.
  animate(
    ".header-logo",
    { opacity: [0, 1], y: [24, 0], scale: [0.98, 1] },
    { duration: 0.65, ease: gentleEase }
  );
  animate(
    "video",
    { opacity: [0, 1], y: [32, 0], scale: [0.985, 1] },
    { duration: 0.75, delay: 0.12, ease: gentleEase }
  );

  // A quiet ambient layer so the first screen feels alive without distracting.
  animate(
    ".logo",
    { y: [0, -4, 0] },
    { duration: 4, repeat: Infinity, ease: "easeInOut" }
  );

  // Screen transitions: each section, card and gallery photo rises into place
  // once, with a short stagger so groups do not all move at the same time.
  const revealTargets = document.querySelectorAll(
    "section, .menu-card, .gallery-list img"
  );
  const revealed = new WeakSet();

  revealTargets.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(24px)";
  });

  inView(
    revealTargets,
    (element) => {
      if (revealed.has(element)) return;
      revealed.add(element);

      const siblings = element.parentElement
        ? [...element.parentElement.children]
        : [element];
      const staggerDelay = Math.min(siblings.indexOf(element) % 3, 2) * 0.06;

      animate(
        element,
        { opacity: [0, 1], y: [24, 0], scale: [0.99, 1] },
        { duration: 0.55, delay: staggerDelay, ease: gentleEase }
      );
    },
    { amount: 0.18, margin: "0px 0px -8% 0px" }
  );

  // Buttons: a small lift on hover/focus, a soft squash while pressed,
  // then a gentle overshoot as they settle back.
  document.querySelectorAll(".map-button, .contact-button").forEach((button) => {
    const lift = () =>
      animate(
        button,
        {
          y: -3,
          scale: 1.03,
          boxShadow: "0 10px 22px rgba(91, 64, 51, 0.24)",
        },
        { duration: 0.24, ease: playfulEase }
      );

    const settle = () =>
      animate(
        button,
        {
          y: 0,
          scale: 1,
          boxShadow: "0 4px 12px rgba(91, 64, 51, 0.16)",
        },
        { duration: 0.3, ease: playfulEase }
      );

    const press = () =>
      animate(
        button,
        {
          y: 1,
          scale: 0.97,
          boxShadow: "0 2px 7px rgba(91, 64, 51, 0.18)",
        },
        { duration: 0.12, ease: "easeOut" }
      );

    button.addEventListener("pointerenter", lift);
    button.addEventListener("focus", lift);
    button.addEventListener("pointerleave", settle);
    button.addEventListener("blur", settle);
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", lift);
    button.addEventListener("pointercancel", settle);
  });
}
