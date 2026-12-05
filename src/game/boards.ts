/** Fixed boards that sit beside the classic island and the Skärgård generator. */

export type Terrain =
  | "wood"
  | "brick"
  | "wool"
  | "grain"
  | "ore"
  | "desert"
  | "sea"
  | "lake";

export type PortKind = "generic" | "wood" | "brick" | "wool" | "grain" | "ore";

export interface HexCell {
  id: string;
  q: number;
  r: number;
  terrain: Terrain;
  number: number | null;
  /** Land component. 0 is the home island (setup). Water is null. */
  island: number | null;
  name?: string;
}

export interface VertexCell {
  id: string;
  x: number;
  y: number;
  hexIds: string[];
  port: { kind: PortKind } | null;
  building: null;
  land?: boolean;
  island?: number | null;
}

export interface EdgeCell {
  id: string;
  a: string;
  b: string;
  hexIds: string[];
  midX: number;
  midY: number;
  ox: number;
  oy: number;
  road: null;
  ship?: null;
  port: { kind: PortKind } | null;
  land?: boolean;
  water?: boolean;
}

export interface BuiltBoard {
  board: { hexes: HexCell[]; vertices: VertexCell[]; edges: EdgeCell[] };
  robberHexId: string | null;
  pirateHexId: string | null;
}

export type Rng = () => number;

const SQRT3 = Math.sqrt(3);
const DIRS: [number, number][] = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
];

export function cubeDist(q: number, r: number, Q: number, R: number): number {
  const dq = q - Q;
  const dr = r - R;
  const ds = -q - r - (-Q - R);
  return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
}

function center(q: number, r: number) {
  return { x: 100 * SQRT3 * (q + r / 2), y: 150 * r };
}

function corners(q: number, r: number) {
  const n = center(q, r);
  return [0, 1, 2, 3, 4, 5].map((i) => {
    const t = (Math.PI / 180) * (60 * i - 30);
    return { x: n.x + 100 * Math.cos(t), y: n.y + 100 * Math.sin(t) };
  });
}

function vid(x: number, y: number) {
  return `${Math.round(x)}:${Math.round(y)}`;
}

function eid(a: string, b: string) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

export function hexId(q: number, r: number) {
  return `${q},${r}`;
}

function shuffle<T>(list: T[], rng: Rng): T[] {
  const n = list.slice();
  for (let i = n.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = n[i]!;
    n[i] = n[j]!;
    n[j] = tmp;
  }
  return n;
}

function isRed(n: number | null) {
  return n === 6 || n === 8;
}

interface Spec {
  q: number;
  r: number;
  terrain: Terrain;
  name?: string;
  /** Part of the home landmass (island 0). Ignored for water. */
  home?: boolean;
}

const WATER = new Set<Terrain>(["sea", "lake"]);

/**
 * Norden, axial coords, north = smaller r.
 * Mainland (Norway + Sweden + Finland, joined in the north) is the home island.
 * Denmark (Jylland, and Fyn+Själland), Iceland, Åland and Gotland are sailed to.
 * Vänern is an inland lake. Water between the countries is sea.
 */
const NORDIC_SPEC: Spec[] = [
  // Iceland
  { q: -4, r: -4, terrain: "wool", name: "Island" },
  { q: -3, r: -4, terrain: "ore" },
  // Norway
  { q: 0, r: -5, terrain: "ore", name: "Troms", home: true },
  { q: 0, r: -4, terrain: "ore", home: true },
  { q: -1, r: -3, terrain: "wood", home: true },
  { q: 0, r: -3, terrain: "brick", name: "Trondheim", home: true },
  { q: 0, r: -2, terrain: "brick", home: true },
  { q: 0, r: -1, terrain: "wool", name: "Oslo", home: true },
  // Sweden
  { q: 2, r: -6, terrain: "wood", name: "Lappland", home: true },
  { q: 1, r: -5, terrain: "brick", home: true },
  { q: 2, r: -5, terrain: "ore", home: true },
  { q: 2, r: -4, terrain: "brick", home: true },
  { q: 2, r: -3, terrain: "grain", home: true },
  { q: 3, r: -3, terrain: "wood", home: true },
  { q: 3, r: -2, terrain: "ore", name: "Bergslagen", home: true },
  { q: 1, r: -1, terrain: "wool", home: true },
  { q: 2, r: -1, terrain: "grain", home: true },
  { q: 3, r: -1, terrain: "wood", name: "Stockholm", home: true },
  { q: 3, r: 0, terrain: "grain", name: "Skåne", home: true },
  // Vänern
  { q: 2, r: -2, terrain: "lake", name: "Vänern" },
  // Finland — touches Sweden only at the northern land border
  { q: 3, r: -6, terrain: "wood", home: true },
  { q: 4, r: -6, terrain: "ore", home: true },
  { q: 4, r: -5, terrain: "wood", home: true },
  { q: 5, r: -5, terrain: "wood", home: true },
  { q: 5, r: -4, terrain: "wool", home: true },
  { q: 5, r: -3, terrain: "wool", home: true },
  { q: 6, r: -3, terrain: "brick", name: "Nyland", home: true },
  // Åland, Gotland
  { q: 5, r: 0, terrain: "wool", name: "Åland" },
  { q: 6, r: 2, terrain: "grain", name: "Gotland" },
  // Denmark
  { q: -1, r: 3, terrain: "wool", home: false },
  { q: 0, r: 3, terrain: "grain", name: "Jylland" },
  { q: 0, r: 2, terrain: "grain" },
  { q: 1, r: 4, terrain: "grain", name: "Fyn" },
  { q: 2, r: 4, terrain: "brick", name: "Själland" },
];

/** Named sea that must be on the board even when it is more than a one-hex halo. */
const NORDIC_SEA: { q: number; r: number; name?: string }[] = [
  { q: -2, r: -4, name: "Norska havet" },
  { q: -2, r: -3, name: "Nordsjön" },
  { q: -1, r: -1 },
  { q: 0, r: 1, name: "Skagerrak" },
  { q: 1, r: 1, name: "Kattegatt" },
  { q: 1, r: 2 },
  { q: 2, r: 2, name: "Öresund" },
  { q: 3, r: 2 },
  { q: 3, r: -5, name: "Bottenviken" },
  { q: 3, r: -4 },
  { q: 4, r: -3 },
  { q: 4, r: -2 },
  { q: 5, r: -2 },
  { q: 5, r: -1 },
  { q: 4, r: 0 },
  { q: 4, r: 1, name: "Östersjön" },
  { q: 5, r: 1 },
  { q: 5, r: 2 },
  { q: 6, r: 1 },
  { q: 7, r: 1 },
];

const PORTS: PortKind[] = [
  "generic",
  "generic",
  "generic",
  "generic",
  "generic",
  "generic",
  "wood",
  "brick",
  "wool",
  "grain",
  "ore",
];

const EXT_NUMBERS = [
  2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12,
];

function numberBag(count: number): number[] {
  const bag = EXT_NUMBERS.slice();
  const extras = [4, 5, 9, 10, 3, 11, 4, 9];
  while (bag.length < count) bag.push(extras[bag.length - EXT_NUMBERS.length] ?? 5);
  return bag.slice(0, count);
}

function assignNumbers(hexes: HexCell[], rng: Rng) {
  const prod = hexes.filter((h) => !WATER.has(h.terrain) && h.terrain !== "desert");
  const byId = new Map(hexes.map((h) => [h.id, h]));
  const bad = (nums: Map<string, number>) => {
    for (const h of prod) {
      const n = nums.get(h.id);
      if (!isRed(n ?? null)) continue;
      for (const [dq, dr] of DIRS) {
        const other = byId.get(hexId(h.q + dq, h.r + dr));
        if (other && isRed(nums.get(other.id) ?? null)) return true;
      }
    }
    return false;
  };
  let last = new Map<string, number>();
  for (let attempt = 0; attempt < 400; attempt++) {
    const bag = shuffle(numberBag(prod.length), rng);
    const nums = new Map<string, number>();
    prod.forEach((h, i) => nums.set(h.id, bag[i]!));
    last = nums;
    if (!bad(nums)) break;
  }
  for (const h of prod) h.number = last.get(h.id) ?? null;
}

function stampIslands(hexes: HexCell[], homeIds: Set<string>) {
  const byId = new Map(hexes.map((h) => [h.id, h]));
  for (const h of hexes) h.island = WATER.has(h.terrain) ? null : undefined!;
  let next = 1;
  const fill = (start: HexCell, id: number) => {
    const q = [start];
    start.island = id;
    while (q.length) {
      const cur = q.pop()!;
      for (const [dq, dr] of DIRS) {
        const n = byId.get(hexId(cur.q + dq, cur.r + dr));
        if (n && n.island === undefined) {
          n.island = id;
          q.push(n);
        }
      }
    }
  };
  const home = hexes.find((h) => homeIds.has(h.id) && !WATER.has(h.terrain));
  if (home) fill(home, 0);
  for (const h of hexes) if (h.island === undefined) fill(h, next++);
}

function weld(hexes: HexCell[], seaRules: boolean): { vertices: VertexCell[]; edges: EdgeCell[] } {
  const byId = new Map(hexes.map((h) => [h.id, h]));
  const vertices = new Map<string, VertexCell>();
  const edges = new Map<string, EdgeCell>();
  for (const hex of hexes) {
    const ids = corners(hex.q, hex.r).map((p) => {
      const id = vid(p.x, p.y);
      const prev = vertices.get(id);
      if (prev) {
        if (!prev.hexIds.includes(hex.id)) prev.hexIds.push(hex.id);
      } else {
        vertices.set(id, {
          id,
          x: p.x,
          y: p.y,
          hexIds: [hex.id],
          port: null,
          building: null,
        });
      }
      return id;
    });
    for (let i = 0; i < 6; i++) {
      const a = ids[i]!;
      const b = ids[(i + 1) % 6]!;
      const id = eid(a, b);
      const prev = edges.get(id);
      if (prev) {
        if (!prev.hexIds.includes(hex.id)) prev.hexIds.push(hex.id);
        continue;
      }
      const va = vertices.get(a)!;
      const vb = vertices.get(b)!;
      const midX = (va.x + vb.x) / 2;
      const midY = (va.y + vb.y) / 2;
      const c = center(hex.q, hex.r);
      const len = Math.hypot(midX - c.x, midY - c.y) || 1;
      edges.set(id, {
        id,
        a,
        b,
        hexIds: [hex.id],
        midX,
        midY,
        ox: (midX - c.x) / len,
        oy: (midY - c.y) / len,
        road: null,
        ...(seaRules ? { ship: null } : {}),
        port: null,
      });
    }
  }
  if (seaRules) {
    for (const v of vertices.values()) {
      const lands = v.hexIds.map((id) => byId.get(id)!).filter((h) => !WATER.has(h.terrain));
      v.land = lands.length > 0;
      v.island = lands[0]?.island ?? null;
    }
    for (const e of edges.values()) {
      const hs = e.hexIds.map((id) => byId.get(id)!);
      e.land = hs.some((h) => !WATER.has(h.terrain));
      e.water = hs.some((h) => WATER.has(h.terrain));
    }
  }
  return { vertices: [...vertices.values()], edges: [...edges.values()] };
}

function placePorts(
  hexes: HexCell[],
  edges: EdgeCell[],
  rng: Rng,
  count: number,
  coastal: (e: EdgeCell, byId: Map<string, HexCell>) => HexCell | null,
) {
  const byId = new Map(hexes.map((h) => [h.id, h]));
  const verts = new Map<string, VertexCell>();
  // ports also mark the two vertices; caller passes vertices separately below
  const coast = edges.filter((e) => coastal(e, byId));
  coast.sort((a, b) => Math.atan2(a.midY, a.midX) - Math.atan2(b.midY, b.midX));
  if (coast.length === 0) return verts;
  const want = Math.min(count, coast.length, PORTS.length);
  const kinds = shuffle(PORTS.slice(0, want), rng);
  const used = new Set<number>();
  const step = coast.length / kinds.length;
  let cursor = rng() * coast.length;
  kinds.forEach((kind) => {
    let idx = Math.floor(cursor) % coast.length;
    let guard = 0;
    while (used.has(idx) && guard < coast.length) {
      idx = (idx + 1) % coast.length;
      guard++;
    }
    used.add(idx);
    cursor += step;
    const edge = coast[idx]!;
    const port = { kind };
    edge.port = port;
    const land = coastal(edge, byId)!;
    const c = center(land.q, land.r);
    const len = Math.hypot(edge.midX - c.x, edge.midY - c.y) || 1;
    edge.ox = (edge.midX - c.x) / len;
    edge.oy = (edge.midY - c.y) / len;
  });
  return verts;
}

function markPortVertices(vertices: VertexCell[], edges: EdgeCell[]) {
  const byId = new Map(vertices.map((v) => [v.id, v]));
  for (const e of edges) {
    if (!e.port) continue;
    for (const id of [e.a, e.b]) {
      const v = byId.get(id);
      if (v && !v.port) v.port = e.port;
    }
  }
}

function halo(specs: Spec[]): Spec[] {
  const have = new Set(specs.map((s) => hexId(s.q, s.r)));
  const extra: Spec[] = [];
  for (const s of specs) {
    if (WATER.has(s.terrain)) continue;
    for (const [dq, dr] of DIRS) {
      const q = s.q + dq;
      const r = s.r + dr;
      const id = hexId(q, r);
      if (have.has(id)) continue;
      have.add(id);
      extra.push({ q, r, terrain: "sea" });
    }
  }
  return [...specs, ...extra];
}

export function buildNordic(rng: Rng): BuiltBoard {
  const named = new Map(NORDIC_SEA.map((s) => [hexId(s.q, s.r), s.name]));
  const base: Spec[] = NORDIC_SPEC.map((s) => ({ ...s }));
  const have = new Set(base.map((s) => hexId(s.q, s.r)));
  for (const sea of NORDIC_SEA) {
    const id = hexId(sea.q, sea.r);
    if (have.has(id)) continue;
    have.add(id);
    base.push({ q: sea.q, r: sea.r, terrain: "sea", name: sea.name });
  }
  const specs = halo(base).map((s) => {
    const id = hexId(s.q, s.r);
    return named.has(id) && !s.name ? { ...s, name: named.get(id) } : s;
  });
  // A named sea that the halo already created as unnamed gets its label.
  for (const s of specs) {
    if (!s.name && named.has(hexId(s.q, s.r))) s.name = named.get(hexId(s.q, s.r));
  }
  const home = new Set(specs.filter((s) => s.home).map((s) => hexId(s.q, s.r)));
  const hexes: HexCell[] = specs.map((s) => ({
    id: hexId(s.q, s.r),
    q: s.q,
    r: s.r,
    terrain: s.terrain,
    number: null,
    island: null,
    ...(s.name ? { name: s.name } : {}),
  }));
  stampIslands(hexes, home);
  assignNumbers(hexes, rng);
  const { vertices, edges } = weld(hexes, true);
  placePorts(hexes, edges, rng, 9, (e, byId) => {
    const hs = e.hexIds.map((id) => byId.get(id)!);
    const land = hs.find((h) => h.island === 0);
    const sea = hs.find((h) => h.terrain === "sea");
    return land && sea ? land : null;
  });
  markPortVertices(vertices, edges);
  const pirate =
    hexes.find((h) => h.name === "Östersjön") ?? hexes.find((h) => h.terrain === "sea");
  return {
    board: { hexes, vertices, edges },
    robberHexId: null,
    pirateHexId: pirate?.id ?? null,
  };
}

/** 30-hex island used when five people play the classic rules. Radius-3 with the six corners and one side hex removed. */
export function largeIslandCoords(): { q: number; r: number }[] {
  const drop = new Set(["3,0", "0,-3", "-3,3", "-3,0", "0,3", "3,-3", "2,1"]);
  const out: { q: number; r: number }[] = [];
  for (let q = -3; q <= 3; q++) {
    for (let r = -3; r <= 3; r++) {
      if (cubeDist(q, r, 0, 0) <= 3 && !drop.has(hexId(q, r))) out.push({ q, r });
    }
  }
  return out;
}

const LARGE_TERRAIN: Terrain[] = [
  ...Array(6).fill("wood"),
  ...Array(6).fill("wool"),
  ...Array(6).fill("grain"),
  ...Array(5).fill("brick"),
  ...Array(5).fill("ore"),
  ...Array(2).fill("desert"),
];

export function buildLargeClassic(rng: Rng): BuiltBoard {
  const coords = largeIslandCoords();
  const terrains = shuffle(LARGE_TERRAIN, rng);
  const hexes: HexCell[] = coords.map((c, i) => ({
    id: hexId(c.q, c.r),
    q: c.q,
    r: c.r,
    terrain: terrains[i] ?? "desert",
    number: null,
    island: 0,
  }));
  assignNumbers(hexes, rng);
  const { vertices, edges } = weld(hexes, false);
  placePorts(hexes, edges, rng, 11, (e, ids) => {
    if (e.hexIds.length !== 1) return null;
    return ids.get(e.hexIds[0]!) ?? null;
  });
  markPortVertices(vertices, edges);
  const desert = hexes.find((h) => h.terrain === "desert") ?? hexes[0]!;
  return { board: { hexes, vertices, edges }, robberHexId: desert.id, pirateHexId: null };
}

export function resourceCounts(hexes: HexCell[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const h of hexes) counts[h.terrain] = (counts[h.terrain] ?? 0) + 1;
  return counts;
}
