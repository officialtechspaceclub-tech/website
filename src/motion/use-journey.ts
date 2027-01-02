import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const waveEnd = 'M0 57C137 91 244 117 366 86C498 52 616 10 735 54C861 103 957 137 1064 105C1198 66 1318 19 1440 26V185H0Z';

export function useJourney(onDark: (dark: boolean) => void) {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState('home');

  useLayoutEffect(() => {
    const scope = root.current!;
    const hero = scope.querySelector('.hero')!;
    const universe = scope.querySelector('.universe')!;
    const wave = scope.querySelector<SVGSVGElement>('.rising-wave')!;
    const wavePath = wave.querySelector('path')!;
    const sections = [...scope.querySelectorAll<HTMLElement>('[data-stop]')];
    const header = document.querySelector<HTMLElement>('.site-header');
    let stopOffsets: number[] = [];
    let waveBottom = 0;
    let navOffset = 0;
    let chapter = '';
    let inverted: boolean | undefined;

    function update() {
      const index = stopOffsets.findLastIndex((top) => top <= window.scrollY + window.innerHeight * .48);
      const next = sections[index]?.id ?? 'home';
      if (next !== chapter) {
        chapter = next;
        setCurrent(next);
      }
      const nextDark = window.scrollY >= waveBottom - navOffset;
      if (nextDark !== inverted) {
        inverted = nextDark;
        onDark(nextDark);
      }
    }

    function measure() {
      stopOffsets = sections.map((section) => section.getBoundingClientRect().top + window.scrollY);
      waveBottom = universe.getBoundingClientRect().top + window.scrollY - wave.clientHeight * .6;
      navOffset = header ? header.offsetHeight / 2 : 36;
      update();
    }

    const animations = gsap.matchMedia();
    animations.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(wavePath, {
        attr: { d: waveEnd }, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo('.starfield', { opacity: 0, y: -24 }, {
        opacity: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: universe, start: 'top 50%', end: 'top top', scrub: true },
      });
      gsap.to('.trajectory-reveal', {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: '.journey', start: 'top 82%', end: 'bottom 55%', scrub: true },
      });
      gsap.utils.toArray<SVGSVGElement>('.planet-art').forEach((planet) => {
        const scene = planet.closest('.scene')!;
        gsap.fromTo(planet, { y: 17 }, {
          y: -17, ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, scope);

    const visible = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.classList.toggle('in-view', isIntersecting);
    });
    scope.querySelectorAll('.scene, .mission').forEach((scene) => visible.observe(scene));
    const resize = new ResizeObserver(measure);
    resize.observe(scope);
    window.addEventListener('scroll', update, { passive: true });
    ScrollTrigger.addEventListener('refresh', measure);
    measure();
    return () => {
      window.removeEventListener('scroll', update);
      ScrollTrigger.removeEventListener('refresh', measure);
      visible.disconnect();
      resize.disconnect();
      animations.revert();
    };
  }, [onDark]);


  return { root, current };
}
