/** Geometry of the nine-triangle mark, measured from the client's logo. viewBox 0 0 640 554. */
const up = (x: number, y: number) => `${x},${y} ${x + 89},${y + 154} ${x - 89},${y + 154}`;
const down = (x: number, y: number) => `${x - 89},${y} ${x + 89},${y} ${x},${y + 154}`;

export const MARK_WIDTH = 640;
export const MARK_HEIGHT = 554;

export const markTriangles: string[] = [
  up(320, 0),
  up(204.6, 200), down(320, 185), up(435.4, 200),
  up(89.2, 400), down(204.6, 385), up(320, 400), down(435.4, 385), up(550.8, 400),
];

/** CSS mask of the nine triangles, so a photograph can be seen through the mark. */
export const markMask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${MARK_WIDTH} ${MARK_HEIGHT}' preserveAspectRatio='none'>${markTriangles
    .map((p) => `<polygon points='${p}'/>`)
    .join("")}</svg>`,
)}")`;
