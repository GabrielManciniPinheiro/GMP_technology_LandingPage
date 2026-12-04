// AUTO-GENERATED from public/assets/gmp-logo-2.png by contour tracing + least-squares
// fitting (mean deviation 0.34px on the 500px source). Do not edit by hand.
//
// The GMP mark is two identical strokes: the violet one is the graphite one rotated
// 180° around the mark's centre. Coordinates below describe the graphite stroke.

/** SVG path of one stroke, in the original 500×500 px space (y-down). */
export const MARK_PATH = "M129.15 24.33L252.14 111.25L205.37 179.5L106.98 110.01L193.42 254.09A105.89 105.89 0 0 1 190.16 368.14L104.16 494.5L4.63 494.5L122.84 320.14A20.44 20.44 0 0 0 123.45 298.15L19.94 125.67A76.13 76.13 0 0 1 129.15 24.33Z";

/** Centre of the 180° rotation that maps one stroke onto the other (px, y-down). */
export const MARK_CENTER = { x: 247.25, y: 252.25 } as const;

/** Tight viewBox enclosing both strokes. */
export const MARK_VIEWBOX = "4.63 10 485.24 484.5";

export const MARK_COLORS = { graphite: "#323232", violet: "#5432ff" } as const;

export type MarkSegment =
  | { type: "move" | "line"; to: [number, number] }
  | { type: "arc"; c: [number, number]; r: number; a0: number; a1: number; clockwise: boolean };

/**
 * Outline of the graphite stroke for 3D extrusion: units of 100px, origin at the
 * rotation centre, y-up. The violet stroke is this outline rotated by π around Z.
 * `clockwise` follows THREE.Path#absarc (true = decreasing angle).
 */
export const MARK_SEGMENTS: MarkSegment[] = [
  {
    "type": "move",
    "to": [
      -1.181,
      2.2792
    ]
  },
  {
    "type": "line",
    "to": [
      0.0489,
      1.41
    ]
  },
  {
    "type": "line",
    "to": [
      -0.4188,
      0.7275
    ]
  },
  {
    "type": "line",
    "to": [
      -1.4027,
      1.4224
    ]
  },
  {
    "type": "line",
    "to": [
      -0.5383,
      -0.0184
    ]
  },
  {
    "type": "arc",
    "c": [
      -1.4462,
      -0.5631
    ],
    "r": 1.0589,
    "a0": 0.540387,
    "a1": -0.597642,
    "clockwise": true
  },
  {
    "type": "line",
    "to": [
      -1.4309,
      -2.4225
    ]
  },
  {
    "type": "line",
    "to": [
      -2.4262,
      -2.4225
    ]
  },
  {
    "type": "line",
    "to": [
      -1.2441,
      -0.6789
    ]
  },
  {
    "type": "arc",
    "c": [
      -1.4133,
      -0.5642
    ],
    "r": 0.2044,
    "a0": -0.595737,
    "a1": 0.540503,
    "clockwise": false
  },
  {
    "type": "line",
    "to": [
      -2.2731,
      1.2658
    ]
  },
  {
    "type": "arc",
    "c": [
      -1.6203,
      1.6575
    ],
    "r": 0.7613,
    "a0": -2.601151,
    "a1": -5.327538,
    "clockwise": true
  }
];
