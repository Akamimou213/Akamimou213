// The clock of the film. Voice phrases are placed one by one; the music drop sits on the landing.
export const FPS = 60, W = 1920, H = 1080;
export const DROP = 8.71, BEAT = 60 / 124;
export const G = (n: number) => DROP + n * BEAT;
export const DURATION = 55.4;
// [start in the take, end in the take, start in the film]
export const VOICE: [number, number, number][] = [
  [0.0, 0.98, 0.22], [1.1, 2.08, 1.25], [2.12, 4.1, 2.36], [4.16, 7.62, 4.66],
  [7.82, 8.84, 8.95], [8.9, 10.58, 10.15], [10.64, 13.8, 12.25], [13.84, 17.0, 16.1],
  [17.05, 18.56, 20.55], [23.14, 26.16, 28.15], [26.2, 27.74, 32.75],
  [27.76, 30.12, 34.45], [30.18, 32.46, 37.0], [32.56, 34.54, 40.35], [34.6, 35.84, 42.45],
  [35.86, 37.44, 43.95], [37.46, 38.34, 45.8], [38.36, 39.94, 47.05], [40.0, 42.3, 49.55],
];
// One line was recorded again: "Any message becomes a task, so everyone knows who's on it, and when it's due."
export const TASK_LINE: [number, number, number][] = [[0.0, 1.69, 22.86], [1.7, 3.375, 24.54], [3.38, 4.36, 26.27]];
