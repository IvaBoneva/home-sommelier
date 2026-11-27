import confetti from "canvas-confetti";

const COLORS = ["#a63ab2", "#d9a441", "#3033ed", "#e5989b"];
//["#b23a5b", "#d9a441", "#f3e9dc", "#e5989b"];

export const rainConfetti = (duration = 1500) => {
  const end = Date.now() + duration;
  let frameId = 0;

  const frame = () => {
    confetti({
      particleCount: 3,
      startVelocity: 0,
      gravity: 0.7,
      ticks: 250,
      origin: { x: Math.random(), y: -0.05 },
      drift: Math.random() - 0.5,
      colors: COLORS,
      zIndex: 1200,
      disableForReducedMotion: true,
    });

    if (Date.now() < end) {
      frameId = requestAnimationFrame(frame);
    }
  };

  frame();

  return () => {
    cancelAnimationFrame(frameId);
    confetti.reset();
  };
};
