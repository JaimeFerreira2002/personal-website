import React from "react";
import "./AnimatedFlatBackground.css";

export default function AnimatedFlatBackground({ scrollFactor }) {
  const startColor = [224, 224, 224]; // #e0e0e0
  const midColor = [32, 58, 67];      // #203a43
  const endColor = [44, 83, 100];     // #2c5364

  const targetStart = [20, 20, 20];
  const targetMid = [10, 10, 30];
  const targetEnd = [5, 5, 50];

  const lerp = (a, b, t) => a + (b - a) * t;
  const colorToString = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;

  const currentStart = startColor.map((v, i) => lerp(v, targetStart[i], scrollFactor));
  const currentMid = midColor.map((v, i) => lerp(v, targetMid[i], scrollFactor));
  const currentEnd = endColor.map((v, i) => lerp(v, targetEnd[i], scrollFactor));

  const style = {
    '--start-color': colorToString(currentStart),
    '--mid-color': colorToString(currentMid),
    '--end-color': colorToString(currentEnd),
  };

  return <div className="animated-bg" style={style} />;
}
