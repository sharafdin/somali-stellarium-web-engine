import confetti from 'canvas-confetti';

/** A quick, small burst for finishing a single lesson. */
export function fireLessonConfetti() {
  confetti({
    particleCount: 60,
    spread: 55,
    origin: { y: 0.7 },
  });
}

/** A bigger, longer celebration for finishing the whole course. */
export function fireCourseConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;
  const colors = ['#10b981', '#34d399', '#a7f3d0', '#facc15'];

  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors });
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors });

    if (Date.now() < end) requestAnimationFrame(frame);
  })();

  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.6 },
    colors,
  });
}
