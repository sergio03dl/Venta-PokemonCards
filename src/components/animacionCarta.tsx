import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimacionCartaHorizontal() {
  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".carrusel .snap-start");

    gsap.set(cards, { opacity: 0, x: -50 });

    cards.forEach((card) => {
      gsap.to(card, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "left center", // cuando la carta entre al centro del viewport
          toggleActions: "play none none none"
        }
      });
    });
  }, []);

  return null;
}
