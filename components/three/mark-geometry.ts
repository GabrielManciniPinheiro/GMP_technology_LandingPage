import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { MARK_SEGMENTS } from "@/lib/gmp-mark";

/** Height of the mark outline, in the same units as MARK_SEGMENTS. */
export const MARK_SIZE = 4.85;

function buildShape() {
  const shape = new THREE.Shape();
  for (const segment of MARK_SEGMENTS) {
    if (segment.type === "arc") {
      shape.absarc(segment.c[0], segment.c[1], segment.r, segment.a0, segment.a1, segment.clockwise);
    } else if (segment.type === "move") {
      shape.moveTo(...segment.to);
    } else {
      shape.lineTo(...segment.to);
    }
  }
  return shape;
}

/**
 * One stroke of the GMP mark as a bevelled solid, centred on the mark's
 * rotation centre. Rotate it by π around Z to get the other stroke.
 */
export function createStrokeGeometry({ depth = 0.62, bevel = 0.07 } = {}) {
  const geometry = new THREE.ExtrudeGeometry(buildShape(), {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelOffset: 0,
    bevelSegments: 6,
    curveSegments: 40,
  });
  geometry.translate(0, 0, -depth / 2);
  // Smooth across the bevel, crisp where faces meet at hard angles.
  const creased = toCreasedNormals(geometry, THREE.MathUtils.degToRad(32));
  geometry.dispose();
  creased.computeBoundingSphere();
  return creased;
}
