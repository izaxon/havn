import assert from "node:assert/strict";
import test from "node:test";
import {
  buildLargeClassic,
  buildNordic,
  cubeDist,
  hexId,
  resourceCounts,
  type HexCell,
  type Rng,
} from "./boards.ts";

function rng(seed: number): Rng {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function land(hexes: HexCell[]) {
  return hexes.filter((h) => h.terrain !== "sea" && h.terrain !== "lake");
}

function adjacentReds(hexes: HexCell[]) {
  const by = new Map(hexes.map((h) => [h.id, h]));
  const dirs: [number, number][] = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
  for (const h of hexes) {
    if (h.number !== 6 && h.number !== 8) continue;
    for (const [dq, dr] of dirs) {
      const n = by.get(hexId(h.q + dq, h.r + dr));
      if (n && (n.number === 6 || n.number === 8)) return true;
    }
  }
  return false;
}

test("nordic map keeps the countries apart and the water between them", () => {
  const built = buildNordic(rng(7));
  const hexes = built.board.hexes;
  const at = (q: number, r: number) => hexes.find((h) => h.q === q && h.r === r);
  const named = (name: string) => hexes.find((h) => h.name === name);

  assert.equal(named("Troms")?.terrain === "sea", false);
  assert.equal(named("Jylland")?.island === 0, false);
  assert.equal(named("Fyn")?.island, named("Själland")?.island);
  assert.notEqual(named("Jylland")?.island, 0);
  assert.notEqual(named("Island")?.island, 0);
  assert.notEqual(named("Åland")?.island, 0);
  assert.notEqual(named("Gotland")?.island, 0);
  assert.equal(named("Stockholm")?.island, 0);
  assert.equal(named("Nyland")?.island, 0);
  assert.equal(named("Vänern")?.terrain, "lake");
  assert.equal(named("Vänern")?.island, null);

  for (const name of ["Östersjön", "Bottenviken", "Kattegatt", "Öresund", "Skagerrak", "Nordsjön"]) {
    assert.equal(named(name)?.terrain, "sea", name);
  }

  // Gulf of Bothnia sits between the Swedish and Finnish coasts.
  const bothnia = named("Bottenviken")!;
  assert.ok(cubeDist(bothnia.q, bothnia.r, 2, -5) === 1);
  assert.ok(cubeDist(bothnia.q, bothnia.r, 4, -5) === 1);
  // Kattegat touches Jylland and is not the Swedish mainland.
  const kat = named("Kattegatt")!;
  assert.equal(cubeDist(kat.q, kat.r, 0, 2), 1);
  assert.notEqual(at(2, -5)?.terrain, "sea");

  const counts = resourceCounts(land(hexes));
  for (const key of ["wood", "brick", "wool", "grain", "ore"]) {
    assert.ok((counts[key] ?? 0) >= 4, `${key} ${counts[key]}`);
  }
  assert.equal(counts.desert ?? 0, 0);
  assert.ok(land(hexes).length >= 28 && land(hexes).length <= 36);

  const ports = built.board.edges.filter((e) => e.port);
  assert.equal(ports.length, 9);
  assert.ok(built.pirateHexId);
  assert.equal(built.robberHexId, null);
  assert.equal(adjacentReds(hexes), false);

  const producing = land(hexes);
  assert.equal(producing.every((h) => h.number != null), true);
});

test("five-player classic island is 30 hexes with a fair spread", () => {
  const built = buildLargeClassic(rng(3));
  const hexes = built.board.hexes;
  assert.equal(hexes.length, 30);
  const counts = resourceCounts(hexes);
  assert.equal(counts.wood, 6);
  assert.equal(counts.wool, 6);
  assert.equal(counts.grain, 6);
  assert.equal(counts.brick, 5);
  assert.equal(counts.ore, 5);
  assert.equal(counts.desert, 2);
  assert.equal(built.board.edges.filter((e) => e.port).length, 11);
  assert.equal(adjacentReds(hexes), false);
  assert.ok(built.robberHexId);
  assert.equal(built.pirateHexId, null);
});
