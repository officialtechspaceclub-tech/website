import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const waveEnd = 'M0 57C137 91 244 117 366 86C498 52 616 10 735 54C861 103 957 137 1064 105C1198 66 1318 19 1440 26V185H0Z';

export function startJourneyAnimation(scope: HTMLElement, measure: () => void) {
  const context = gsap.context(() => {
    gsap.to('.rising-wave path', {
      attr: { d: waveEnd }, ease: 'none',
      scrollTrigger: { trigger: scope.querySelector('.hero')!, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.fromTo('.starfield', { opacity: 0, y: -24 }, {
      opacity: 1, y: 0, ease: 'none',
      scrollTrigger: { trigger: scope.querySelector('.universe')!, start: 'top 50%', end: 'top top', scrub: true },
    });
    gsap.fromTo('.trajectory-reveal', { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: scope.querySelector('.journey')!, start: 'top 82%', end: 'bottom 55%', scrub: true },
    });
    scope.querySelectorAll('.planet-art').forEach((planet) => {
      gsap.fromTo(planet, { y: 17 }, {
        y: -17, ease: 'none',
        scrollTrigger: { trigger: planet.closest('.scene')!, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }, scope);

  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.refresh();

  return () => {
    ScrollTrigger.removeEventListener('refresh', measure);
    context.revert();
  };
}
