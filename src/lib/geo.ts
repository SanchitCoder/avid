import { mapProjection } from "@/content/map-projection";

const rad = Math.PI / 180;

/** Positions a city on the pre-drawn map. */
export function project(map: "nepal" | "world", latitude: number, longitude: number) {
  const { x0, y0, k } = mapProjection[map];
  const y = map === "nepal" ? Math.log(Math.tan(Math.PI / 4 + (latitude * rad) / 2)) : latitude * rad;
  return { x: Math.round((x0 + k * longitude * rad) * 10) / 10, y: Math.round((y0 - k * y) * 10) / 10 };
}
