type Point = { x: number; y: number };
type PathSample = { y: number; distance: number };

// Interpolate x as a function of y with a monotone cubic Hermite spline.
// Each knot supplies one slope to both adjacent Béziers. The weighted harmonic
// mean limits overshoot, and a change in horizontal direction has a vertical tangent.
function drawPath(points: Point[], landingHandle: number) {
  const spans = points.slice(1).map((point, index) => {
    const previous = points[index];
    const height = point.y - previous.y;
    return { height, slope: (point.x - previous.x) / height };
  });
  const tangents = points.map((_, index) => {
    const before = spans[index - 1];
    const after = spans[index];
    if (!before || !after || before.slope * after.slope <= 0) return 0;
    const beforeWeight = 2 * after.height + before.height;
    const afterWeight = after.height + 2 * before.height;
    return (beforeWeight + afterWeight) / (beforeWeight / before.slope + afterWeight / after.slope);
  });

  let path = `M ${points[0].x} ${points[0].y}`;
  for (const [index, { height }] of spans.entries()) {
    const from = points[index];
    const to = points[index + 1];
    const handle = height / 3;
    const landing = index === spans.length - 1;
    const endControl = landing
      ? { x: to.x + landingHandle, y: to.y }
      : { x: to.x - tangents[index + 1] * handle, y: to.y - handle };
    path += ` C ${from.x + tangents[index] * handle} ${from.y + handle}, ${endControl.x} ${endControl.y}, ${to.x} ${to.y}`;
  }
  return path;
}

function distanceAtHeight(samples: PathSample[], y: number) {
  let start = 0;
  let end = samples.length - 1;
  while (end - start > 1) {
    const mid = (start + end) >> 1;
    if (samples[mid].y < y) start = mid;
    else end = mid;
  }
  const from = samples[start];
  const to = samples[end];
  const progress = (y - from.y) / (to.y - from.y);
  return from.distance + progress * (to.distance - from.distance);
}

export function createOrbit(scope: HTMLElement) {
  const route = scope.querySelector<SVGSVGElement>('.trajectory')!;
  const path = route.querySelector<SVGPathElement>('.orbit-path')!;
  const ship = route.querySelector<SVGGElement>('.orbit-ship')!;
  const scenes = [...scope.querySelectorAll<HTMLElement>('.scene')].map((scene) => ({
    art: scene.querySelector<HTMLElement>('.scene-visual')!,
    content: scene.querySelector<HTMLElement>('.scene-content')!,
  }));
  const destination = scope.querySelector<SVGSVGElement>('.mission-landing')!;
  const arrivalPoint = destination.querySelector<SVGCircleElement>('.arrival-point')!;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let samples: PathSample[] = [];
  let startScroll = 0;
  let approachScroll = 0;
  let endScroll = 0;
  let approachY = 0;
  let approachDistance = 0;
  let length = 0;
  let scale = 1;
  let lastDistance = -1;

  function measure() {
    const bounds = route.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const points: Point[] = [];
    const first = scenes[0];
    const stacked = first.content.offsetTop > first.art.offsetTop + first.art.offsetHeight;
    scale = stacked ? .7 : bounds.width < 900 ? .82 : 1;

    const add = (x: number, y: number) => {
      const lastY = points.at(-1)?.y ?? -Infinity;
      points.push({
        x: Math.max(18, Math.min(bounds.width - 18, x - bounds.left)),
        y: Math.max(lastY + 1, y - bounds.top),
      });
    };

    for (const [index, { art, content }] of scenes.entries()) {
      const visual = art.getBoundingClientRect();
      const copy = content.getBoundingClientRect();
      const onLeft = index % 2 === 0;
      const side = onLeft ? 1 : -1;
      const edge = onLeft ? bounds.left : bounds.right;
      if (stacked) {
        // Cross the open space between scenes, then tuck the route beside the copy.
        if (index > 0) add(edge + side * 23, visual.top + visual.height * .13);
        add(onLeft ? visual.left + visual.width * .07 : visual.right - visual.width * .07, visual.top + visual.height * .55);
        add(edge + side * 19, copy.top - 15);
        add(edge + side * 21, copy.bottom - 4);
      } else {
        // Pass the inside shoulder of each planet. Alternate art and copy
        // across the route so the connector can sweep through open space.
        const shoulder = visual.left + visual.width * (onLeft ? .87 : .13);
        add(shoulder, visual.top + visual.height * .55);
      }
    }

    const landing = destination.getBoundingClientRect();
    const marker = arrivalPoint.getBoundingClientRect();
    const arrivalX = marker.left + marker.width / 2;
    const arrivalY = marker.top + marker.height / 2;
    const approachX = Math.min(bounds.right - 24, arrivalX + Math.max(48, landing.width * .32));
    add(approachX, arrivalY - Math.max(112, landing.height * .88));
    approachY = points.at(-1)!.y;
    add(arrivalX, arrivalY);

    route.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    // The final control handle lies level with the destination, so the ship
    // finishes facing the landing site instead of continuing down the page.
    path.setAttribute('d', drawPath(points, Math.max(1, (approachX - arrivalX) * .68)));
    length = path.getTotalLength();
    const pageTop = bounds.top + window.scrollY;
    const sightline = window.innerHeight * .53;
    startScroll = pageTop + points[0].y - sightline;
    endScroll = document.documentElement.scrollHeight - window.innerHeight;

    // Cache arc-length samples on layout changes. Scroll follows a vertical
    // sightline, with SVG geometry determining travel speed through the curves.
    const steps = Math.max(1, Math.ceil(length / 10));
    samples = Array.from({ length: steps + 1 }, (_, index) => {
      const distance = length * index / steps;
      return { y: path.getPointAtLength(distance).y, distance };
    });
    approachDistance = distanceAtHeight(samples, approachY);

    // The approach starts at a vertical tangent. Give the easing twice the
    // remaining arc length so its starting speed matches the cruise speed.
    const cruiseHeight = approachY - points[0].y;
    const landingHeight = 2 * (length - approachDistance);
    approachScroll = startScroll + (endScroll - startScroll) * cruiseHeight / (cruiseHeight + landingHeight);
    lastDistance = -1;
  }

  function update(scroll: number) {
    if (!length) return;
    let distance = 0;
    if (!reducedMotion.matches && scroll > startScroll) {
      if (scroll >= endScroll) {
        distance = length;
      } else if (scroll < approachScroll) {
        const progress = (scroll - startScroll) / (approachScroll - startScroll);
        const first = samples[0];
        distance = distanceAtHeight(samples, first.y + progress * (approachY - first.y));
      } else {
        const progress = (scroll - approachScroll) / (endScroll - approachScroll);
        const remaining = 1 - progress;
        distance = length - (length - approachDistance) * remaining * remaining;
      }
    }
    if (distance === lastDistance) return;
    lastDistance = distance;
    const position = path.getPointAtLength(distance);
    const before = path.getPointAtLength(Math.max(0, distance - 5));
    const after = path.getPointAtLength(Math.min(length, distance + 5));
    const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
    ship.setAttribute('transform', `translate(${position.x} ${position.y}) rotate(${angle}) scale(${scale})`);
    ship.removeAttribute('visibility');
  }

  return { measure, update, reducedMotion };
}
