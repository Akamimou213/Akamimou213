import React from "react";
import { AbsoluteFill, staticFile, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { loadFont } from "@remotion/fonts";
import { Bubble, Hand, Mascot3D, Phone, StudioLight, Tile3D, type Bend } from "./kit";

loadFont({ family: "Geist", url: staticFile("fonts/geist.woff2"), weight: "100 900" });
const fin = (a: number, b: number, c: number, s = 0): [number, number, number][] => [[0, 0, 0], [s, 0, a], [0, 0, b], [0, 0, c]];
export const BEND: Bend = { thumb: [[-0.2, -0.5, 0], [-0.35, -0.35, 0], [-0.45, 0.1, 0]], index: fin(0.12, 0.55, 0.75, -0.04), middle: fin(0.1, 0.6, 0.8), ring: fin(0.1, 0.65, 0.8, 0.02), pinky: fin(0.15, 0.75, 0.8, 0.06) };
export const Opening: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ background: "#fff" }}><ThreeCanvas width={width} height={height} shadows camera={{ fov: 26, position: [0, 0, 5] }}><StudioLight />
    <Phone screen="app/screen-files.png" />
    <group position={[-0.52, -0.42, -0.16]} rotation={[0, 0, 0.55]} scale={10}><group rotation={[Math.PI / 2, 0, Math.PI / 2]}><Hand side="left" bend={BEND} skin="#c98a6b" /></group></group>
    <group position={[1.3, 0.5, 0]} scale={0.2}><Bubble><Tile3D kind="mail" /></Bubble></group><group position={[1.3, -0.3, 0]} scale={0.4}><Mascot3D open={1} /></group>
  </ThreeCanvas></AbsoluteFill>);
};
