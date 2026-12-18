import * as THREE from "three";
import { cloud, type ShapeResult } from "@/components/kit/particleShapes";
import { globe, sphere } from "@/components/kit/particleShapes/parts";
import { spread } from "@/components/kit/particleShapes/sample";

export type DriftBuild = (count: number) => Float32Array;

export type DriftSet = {
  id: string;
  label: string;
  heroRing: number;
  hero: DriftBuild;
  compass?: DriftBuild;
  galaxy: DriftBuild;
  stars: DriftBuild;
  model: DriftBuild;
  close: DriftBuild;
};

const rnd = Math.random;
const TAU = Math.PI * 2;

const fill = (count: number, at: (i: number) => [number, number, number]) => {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) out.set(at(i), i * 3);
  return out;
};

const scaled = (positions: Float32Array, s: number) => positions.map((v) => v * s);

const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;

// Dense 3D rectangular gold particle sculpture
export const rectangularSculpture: DriftBuild = (n) =>
  fill(n, () => {
    const pick = rnd();
    if (pick < 0.72) {
      // Main rectangular volume: Width X [-2.8, 2.8], Height Y [-1.6, 1.6], Depth Z [-0.35, 0.35]
      const x = (rnd() - 0.5) * 5.6;
      const y = (rnd() - 0.5) * 3.2;
      const z = (rnd() - 0.5) * 0.7;
      return [x, y, z];
    } else if (pick < 0.90) {
      // Structured internal grid lattice for defined density
      const gx = (Math.floor(rnd() * 40) / 39 - 0.5) * 5.6;
      const gy = (Math.floor(rnd() * 24) / 23 - 0.5) * 3.2;
      const gz = (rnd() - 0.5) * 0.5;
      return [gx + gauss() * 0.02, gy + gauss() * 0.02, gz];
    } else {
      // Boundary frame motes for clean rectangular perimeter definition
      const edge = Math.floor(rnd() * 4);
      let x = (rnd() - 0.5) * 5.6;
      let y = (rnd() - 0.5) * 3.2;
      if (edge === 0) x = 2.8 * (rnd() < 0.5 ? 1 : -1) + gauss() * 0.04;
      else if (edge === 1) y = 1.6 * (rnd() < 0.5 ? 1 : -1) + gauss() * 0.04;
      const z = (rnd() - 0.5) * 0.6;
      return [x, y, z];
    }
  });

// Precise 3D DCG Monogram & Compass Rose template for hero particle sculpture
export const dcgMonogramTemplate: DriftBuild = (n) =>
  fill(n, () => {
    const pick = rnd();

    // 1. Monogram 'D' (Left architectural element: x ∈ [-2.2, -0.8]) - 24%
    if (pick < 0.24) {
      if (rnd() < 0.45) {
        // Vertical stem of D
        const y = (rnd() - 0.5) * 2.8;
        const x = -2.0 + (rnd() - 0.5) * 0.18;
        const z = (rnd() - 0.5) * 0.25;
        return [x, y, z];
      } else {
        // Curved arch of D
        const a = (rnd() - 0.5) * Math.PI; // -PI/2 to PI/2
        const r = 1.35 + (rnd() - 0.5) * 0.16;
        const x = -2.0 + Math.cos(a) * r;
        const y = Math.sin(a) * r;
        const z = (rnd() - 0.5) * 0.25;
        return [x, y, z];
      }
    }

    // 2. Monogram 'C' (Center architectural element: x ∈ [-0.7, 0.7]) - 24%
    if (pick < 0.48) {
      const a = (rnd() * 1.5 + 0.35) * Math.PI; // 0.35PI to 1.85PI
      const r = 1.3 + (rnd() - 0.5) * 0.16;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      const z = (rnd() - 0.5) * 0.25;
      return [x, y, z];
    }

    // 3. Monogram 'G' (Right architectural element: x ∈ [0.8, 2.2]) - 24%
    if (pick < 0.72) {
      if (rnd() < 0.75) {
        // Outer arc of G
        const a = (rnd() * 1.6 + 0.25) * Math.PI;
        const r = 1.3 + (rnd() - 0.5) * 0.16;
        const x = 1.8 + Math.cos(a) * r;
        const y = Math.sin(a) * r;
        const z = (rnd() - 0.5) * 0.25;
        return [x, y, z];
      } else {
        // Horizontal bar of G
        const x = 1.2 + rnd() * 0.7;
        const y = (rnd() - 0.5) * 0.18;
        const z = (rnd() - 0.5) * 0.22;
        return [x, y, z];
      }
    }

    // 4. Surrounding 3D Compass Bezel & Architectural Ring - 28%
    if (rnd() < 0.6) {
      const a = rnd() * TAU;
      const r = 2.75 + (rnd() - 0.5) * 0.12;
      return [Math.cos(a) * r, Math.sin(a) * r, (rnd() - 0.5) * 0.3];
    } else {
      const arm = Math.floor(rnd() * 4);
      const angle = arm * (Math.PI / 2);
      const dist = 2.6 + rnd() * 0.8;
      const x = Math.cos(angle) * dist + (rnd() - 0.5) * 0.1;
      const y = Math.sin(angle) * dist + (rnd() - 0.5) * 0.1;
      return [x, y, (rnd() - 0.5) * 0.2];
    }
  });

// Precise, symmetrical 3D compass rose template for cursor transformation
export const compassRoseTemplate: DriftBuild = (n) =>
  fill(n, () => {
    const pick = rnd();

    // 1. 4 Cardinal Points (N, E, S, W) - 40% of particles
    if (pick < 0.40) {
      const arm = Math.floor(rnd() * 4); // 0=North, 1=East, 2=South, 3=West
      const angle = arm * (Math.PI / 2);

      const t = Math.pow(rnd(), 0.75); // base (0.24) to tip (1.05)
      const r = 0.24 + t * 0.81;

      const maxW = 0.22 * (1 - t);
      const s = rnd() - 0.5;
      const side = s * maxW;

      const spineFactor = 1 - Math.abs(s * 2);
      const zVal = spineFactor * (1 - t) * (arm % 2 === 0 ? 0.15 : 0.1) * (rnd() < 0.5 ? 1 : -0.3);

      const lx = side;
      const ly = r;

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const rx = lx * cosA - ly * sinA;
      const ry = lx * sinA + ly * cosA;
      return [rx, ry, zVal];
    }

    // 2. 4 Ordinal Points (NE, SE, SW, NW) - 22% of particles
    if (pick < 0.62) {
      const arm = Math.floor(rnd() * 4);
      const angle = arm * (Math.PI / 2) + Math.PI / 4;

      const t = Math.pow(rnd(), 0.75);
      const r = 0.22 + t * 0.50;
      const maxW = 0.14 * (1 - t);
      const s = rnd() - 0.5;
      const side = s * maxW;

      const spineFactor = 1 - Math.abs(s * 2);
      const zVal = spineFactor * (1 - t) * 0.08 * (rnd() < 0.5 ? 1 : -0.3);

      const lx = side;
      const ly = r;

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const rx = lx * cosA - ly * sinA;
      const ry = lx * sinA + ly * cosA;
      return [rx, ry, zVal];
    }

    // 3. Outer Bezel Ring & Graduation Ticks - 24% of particles
    if (pick < 0.86) {
      if (rnd() < 0.35) {
        const step = Math.floor(rnd() * 24) * (Math.PI / 12);
        const t = rnd();
        const rVal = 0.82 + t * 0.08;
        return [rVal * Math.sin(step), rVal * Math.cos(step), (rnd() - 0.5) * 0.02];
      } else {
        const a = rnd() * TAU;
        const rVal = 0.82 + (rnd() - 0.5) * 0.035;
        return [rVal * Math.cos(a), rVal * Math.sin(a), (rnd() - 0.5) * 0.03];
      }
    }

    // 4. Inner Bezel Ring - 8% of particles
    if (pick < 0.94) {
      const a = rnd() * TAU;
      const rVal = 0.50 + (rnd() - 0.5) * 0.025;
      return [rVal * Math.cos(a), rVal * Math.sin(a), (rnd() - 0.5) * 0.03];
    }

    // 5. Center Pivot Gem / Ring - 6% of particles
    const a = rnd() * TAU;
    const rVal = rnd() * 0.16;
    return [rVal * Math.cos(a), rVal * Math.sin(a), (rnd() - 0.5) * 0.05];
  });

const galaxy: DriftBuild = (n) =>
  fill(n, (i) => {
    const arm = i % 2, rr = Math.pow(rnd(), 0.9) * 4.2;
    const a = arm * Math.PI + rr * 1.35 + (rnd() - 0.5) * (0.35 + rr * 0.08);
    const ring = rnd() < 0.35 ? (rnd() < 0.5 ? 1.25 : 3.1) + (rnd() - 0.5) * 0.12 : rr;
    const ang = rnd() < 0.35 ? rnd() * TAU : a;
    return [Math.cos(ang) * ring, (rnd() - 0.5) * 0.08 * (1.2 - ring / 4.5), Math.sin(ang) * ring];
  });

const star = (): [number, number, number] => {
  const d = 3 + Math.pow(rnd(), 0.6) * 9, th = rnd() * TAU, ph = Math.acos(2 * rnd() - 1);
  return [d * Math.sin(ph) * Math.cos(th), d * Math.sin(ph) * Math.sin(th) * 0.7, d * Math.cos(ph) - 2];
};

const stars: DriftBuild = (n) => fill(n, star);

const rings: DriftBuild = (n) =>
  fill(n, () => {
    const pick = rnd();
    if (pick < 0.18) {
      const v = new THREE.Vector3(gauss(), gauss(), gauss()).normalize().multiplyScalar(0.7 * Math.cbrt(rnd()));
      return [v.x, v.y, v.z];
    }
    const band = pick < 0.5 ? [1.5, 0.18] : pick < 0.8 ? [2.5, 0.3] : [3.6, 0.12];
    const r = band[0] + (rnd() - 0.5) * band[1], a = rnd() * TAU;
    return [Math.cos(a) * r, (rnd() - 0.5) * 0.04, Math.sin(a) * r];
  });

const nebula: DriftBuild = (n) => {
  const blobs = Array.from({ length: 9 }, () => [(rnd() - 0.5) * 14, (rnd() - 0.5) * 7, -2 - rnd() * 8, 0.8 + rnd() * 1.8]);
  return fill(n, () => {
    if (rnd() < 0.35) return star();
    const b = blobs[Math.floor(rnd() * blobs.length)];
    return [b[0] + gauss() * b[3], b[1] + gauss() * b[3] * 0.6, b[2] + gauss() * b[3]];
  });
};

const waveField: DriftBuild = (n) => {
  const tilt = new THREE.Matrix4().makeRotationX(0.9);
  const v = new THREE.Vector3();
  return fill(n, () => {
    const x = (rnd() - 0.5) * 6.4, z = (rnd() - 0.5) * 4;
    const y = Math.sin(x * 1.3) * 0.32 + Math.cos(z * 1.7 + x * 0.6) * 0.26;
    v.set(x, y, z).applyMatrix4(tilt);
    return [v.x, v.y, v.z];
  });
};

const helix: DriftBuild = (n) =>
  fill(n, () => {
    const y = (rnd() - 0.5) * 5.6, a = y * 1.6, r = 1.15;
    if (rnd() < 0.22) {
      const t = rnd() * 2 - 1, step = Math.round(y * 3) / 3, b = step * 1.6;
      return [Math.cos(b) * r * t, step, Math.sin(b) * r * t];
    }
    const side = rnd() < 0.5 ? 0 : Math.PI, j = 0.05;
    return [Math.cos(a + side) * r + gauss() * j, y, Math.sin(a + side) * r + gauss() * j];
  });

const grid: DriftBuild = (n) =>
  fill(n, () => {
    const s = 0.9;
    return [Math.round((rnd() - 0.5) * 16 / s) * s + gauss() * 0.02, Math.round((rnd() - 0.5) * 9 / s) * s + gauss() * 0.02, (rnd() - 0.5) * 12 - 2];
  });

const lattice: DriftBuild = (n) =>
  fill(n, () => {
    const k = 3, s = 1.05;
    const node = [Math.floor(rnd() * (2 * k + 1)) - k, Math.floor(rnd() * (2 * k + 1)) - k, Math.floor(rnd() * (2 * k + 1)) - k];
    const axis = Math.floor(rnd() * 3);
    node[axis] += rnd();
    const p = node.map((c) => c * s * 0.62) as [number, number, number];
    return Math.hypot(...p) > 3.4 ? [p[0] * 0.5, p[1] * 0.5, p[2] * 0.5] : p;
  });

const shards: DriftBuild = (n) => {
  const centres = Array.from({ length: 70 }, () => [(rnd() - 0.5) * 16, (rnd() - 0.5) * 9, -1 - rnd() * 10, 0.15 + rnd() * 0.45]);
  return fill(n, () => {
    const c = centres[Math.floor(rnd() * centres.length)];
    const v = new THREE.Vector3(gauss(), gauss() * 1.8, gauss());
    const l1 = Math.abs(v.x) + Math.abs(v.y) / 1.8 + Math.abs(v.z) || 1;
    v.multiplyScalar(c[3] / l1);
    return [c[0] + v.x, c[1] + v.y, c[2] + v.z];
  });
};

const network: DriftBuild = (n) => {
  const nodes = Array.from({ length: 48 }, () => new THREE.Vector3(gauss(), gauss(), gauss()).normalize().multiplyScalar(2.2 + rnd() * 1.4));
  const links: [THREE.Vector3, THREE.Vector3][] = [];
  nodes.forEach((a) => {
    const near = [...nodes].sort((p, q) => p.distanceTo(a) - q.distanceTo(a)).slice(1, 4);
    near.forEach((b) => links.push([a, b]));
  });
  const v = new THREE.Vector3();
  return fill(n, () => {
    if (rnd() < 0.3) {
      const c = nodes[Math.floor(rnd() * nodes.length)];
      v.set(gauss(), gauss(), gauss()).multiplyScalar(0.07).add(c);
    } else {
      const [a, b] = links[Math.floor(rnd() * links.length)];
      v.copy(a).lerp(b, rnd());
    }
    return [v.x, v.y * 0.9, v.z];
  });
};

const stream: DriftBuild = (n) => {
  const lanes = Array.from({ length: 140 }, () => [(rnd() - 0.5) * 15, (rnd() - 0.5) * 8]);
  return fill(n, () => {
    const l = lanes[Math.floor(rnd() * lanes.length)];
    return [l[0] + gauss() * 0.02, l[1] + gauss() * 0.02, (rnd() - 0.5) * 12 - 2];
  });
};

const ico: DriftBuild = (n) => scaled(cloud((add) => add(new THREE.IcosahedronGeometry(1, 0), 1), n, 0.55).positions, 2.1);

const ball: DriftBuild = (n) => scaled((sphere(n) as ShapeResult).positions, 2.6);

const earth: DriftBuild = (n) => scaled((globe(46, true)(n) as ShapeResult).positions, 3.4);

const knot: DriftBuild = (n) => scaled(cloud((add) => add(new THREE.TorusKnotGeometry(1, 0.28, 320, 28, 2, 3), 90), n, 0).positions, 2.3);

const planet: DriftBuild = (n) => {
  const tilt = new THREE.Matrix4().makeRotationX(0.42).premultiply(new THREE.Matrix4().makeRotationZ(-0.28));
  const moons = [[2.35, 0.6, 0.16], [-2.05, -0.95, 0.12], [0.5, 1.75, 0.09]];
  return spread(n, (v) => {
    const pick = rnd();
    if (pick < 0.46) v.set(gauss(), gauss(), gauss()).normalize().multiplyScalar(1.05);
    else if (pick < 0.92) {
      const r = Math.sqrt(1.55 ** 2 + rnd() * (2.35 ** 2 - 1.55 ** 2)), a = rnd() * TAU;
      const gap = r > 1.92 && r < 2.0 ? 0.6 : 1;
      v.set(Math.cos(a) * r * gap, (rnd() - 0.5) * 0.03, Math.sin(a) * r * gap).applyMatrix4(tilt);
    } else {
      const m = moons[Math.floor(rnd() * moons.length)];
      v.set(gauss(), gauss(), gauss()).normalize().multiplyScalar(m[2]).add(new THREE.Vector3(m[0], m[1], 0.4));
    }
  });
};

const ribbon: DriftBuild = (n) =>
  spread(n, (v) => {
    const x = (rnd() - 0.5) * 4.8, w = (rnd() - 0.5) * 1.8, th = x * 0.75 + 0.4;
    const lift = Math.sin(x * 1.3) * 0.75;
    v.set(x, lift + Math.cos(th) * w, Math.sin(th) * w + Math.cos(x * 0.9) * 0.4);
  });

const crystals: DriftBuild = (n) =>
  scaled(
    cloud((add) => {
      const up = new THREE.Vector3(0, 1, 0);
      [[0, 0, 0.42, 2.6], [0.55, -0.35, 0.3, 1.8], [-0.6, -0.25, 0.32, 1.9], [0.3, 0.6, 0.24, 1.4], [-0.35, 0.55, 0.22, 1.3], [0.95, 0.15, 0.2, 1.1], [-1, 0.2, 0.18, 1.0]].forEach(([dx, dz, r, h]) => {
        const body = new THREE.CylinderGeometry(r, r * 1.08, h, 6).translate(0, h / 2, 0);
        const tip = new THREE.ConeGeometry(r, r * 1.7, 6).translate(0, h + r * 0.85, 0);
        const q = new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(dx, 1.6, dz).normalize());
        [body, tip].forEach((g) => add(g.applyQuaternion(q).translate(dx * 0.35, -1.2, dz * 0.35)));
      });
    }, n, 0.4).positions,
    2.3,
  );

const lattice3: DriftBuild = (n) =>
  scaled(
    cloud((add) => {
      add(new THREE.IcosahedronGeometry(0.95, 2), 5);
      [[1.3, 0.35, 0], [1.55, -0.5, 0.6], [1.8, 0.15, -0.9]].forEach(([r, x, z]) =>
        add(new THREE.TorusGeometry(r, 0.012, 3, 160).rotateX(Math.PI / 2 + x).rotateZ(z), 60),
      );
    }, n, 0.8).positions,
    2.2,
  );

export const DRIFT_SETS: Record<string, DriftSet> = {
  drift: { id: "drift", label: "DCG Compass: 3D rectangular particle sculpture & compass rose interaction", heroRing: 0, hero: rectangularSculpture, compass: compassRoseTemplate, galaxy, stars, model: knot, close: stars },
  orbit: { id: "orbit", label: "Orbit: sphere, rings, nebula, planet", heroRing: 0, hero: ball, galaxy: rings, stars: nebula, model: planet, close: nebula },
  wave: { id: "wave", label: "Wave: field, helix, grid, ribbon", heroRing: 0, hero: waveField, galaxy: helix, stars: grid, model: ribbon, close: grid },
  prism: { id: "prism", label: "Prism: icosahedron, lattice, crystal, cluster", heroRing: 0, hero: ico, galaxy: lattice, stars: shards, model: crystals, close: shards },
  signal: { id: "signal", label: "Signal: globe, network, stream, lattice sphere", heroRing: 0, hero: earth, galaxy: network, stars: stream, model: lattice3, close: stream },
};
