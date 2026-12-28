// The clock of the film. Voice phrases are placed one by one; the music drop sits on the landing.
export const FPS = 60, W = 1920, H = 1080;
export const DROP = 8.71, BEAT = 60 / 124;
export const G = (n: number) => DROP + n * BEAT;
export const DURATION = 55.4;
// [start in the take, end in the take, start in the film]
export const VOICE: [number, number, number][] = [
  [7.82, 8.84, 8.95], [8.9, 10.58, 10.15], [10.64, 13.8, 12.25], [13.84, 17.0, 16.1],
  [17.05, 18.56, 20.55], [23.14, 26.16, 28.15],
  [32.56, 34.54, 40.35], [34.6, 35.84, 42.45],
  [35.86, 37.44, 43.95], [37.46, 38.34, 45.8], [38.36, 39.94, 47.05], [40.0, 42.3, 49.55],
];
// One line was recorded again: "Any message becomes a task, so everyone knows who's on it, and when it's due."
export const TASK_LINE: [number, number, number][] = [[0.0, 1.69, 22.86], [1.7, 3.375, 24.54], [3.38, 4.36, 26.27]];
// The price lines, recorded as: "Hire one person, and you pay for one more seat. Hire ten, and you pay for ten more.
// And your client work? It's still scattered across different apps. Drumee doesn't charge you per seat. It's one price
// for your whole team. Hire one person, or hire ten. The price stays the same."
export const SEAT_LINE: [number, number, number][] = [
  [0.0, 1.14, 0.15], [1.145, 2.7, 1.22], [2.8, 3.56, 2.87], [3.61, 4.92, 3.62], [5.055, 6.06, 5.15], [6.145, 8.2, 6.2],
  [8.31, 10.11, 32.68], [10.12, 12.05, 34.86], [12.055, 13.9, 36.95], [13.905, 15.13, 38.86],
];
