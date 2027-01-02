import { useEffect, useRef, useState } from 'react';

export function useJourney(onDark: (dark: boolean) => void) {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState('home');

  useEffect(() => {
    const scope = root.current!;
    const universe = scope.querySelector('.universe')!;
    const wave = scope.querySelector<SVGSVGElement>('.rising-wave')!;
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

    const visible = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.classList.toggle('in-view', isIntersecting);
    });
    scope.querySelectorAll('.scene, .mission').forEach((scene) => visible.observe(scene));
    const resize = new ResizeObserver(measure);
    resize.observe(scope);
    window.addEventListener('scroll', update, { passive: true });
    measure();

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let disposed = false;
    let stopAnimation: (() => void) | undefined;

    function updateMotion() {
      if (!motion.matches) {
        stopAnimation?.();
        stopAnimation = undefined;
        return;
      }
      if (stopAnimation) return;
      void import('./journey-animation').then(({ startJourneyAnimation }) => {
        // The user may navigate away or change their motion preference while the chunk loads.
        if (disposed || !motion.matches || stopAnimation) return;
        stopAnimation = startJourneyAnimation(scope, measure);
      }).catch((error: unknown) => {
        if (!disposed) console.error('Unable to load journey animations', error);
      });
    }

    motion.addEventListener('change', updateMotion);
    updateMotion();

    return () => {
      disposed = true;
      motion.removeEventListener('change', updateMotion);
      stopAnimation?.();
      window.removeEventListener('scroll', update);
      visible.disconnect();
      resize.disconnect();
    };
  }, [onDark]);

  return { root, current };
}
