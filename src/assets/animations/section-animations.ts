import { gsap } from "gsap";

export const revealSection = (element: HTMLElement) => {
  gsap.fromTo(
    element,
    { autoAlpha: 0, y: 50 },
    {
      duration: 1,
      autoAlpha: 1,
      y: 0,
      ease: "power3.out",
      overwrite: "auto"
    }
  );
};
