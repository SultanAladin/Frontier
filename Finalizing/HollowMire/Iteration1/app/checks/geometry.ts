import assert from "node:assert/strict";
import { course, random } from "../src/course";
import { cypress } from "../src/cypress";

const rng = random(1);
for (const colossal of [false, true]) {
  for (let i = 0; i < 3; i++) {
    const { geometry: g } = cypress(rng, colossal);
    const ind = g.index!.array;
    const edges = new Map<number, number>();
    const count = new Map<number, number>();
    const used = new Set<number>();
    for (let j = 0; j < ind.length; j++) {
      const a = ind[j];
      const b = ind[j % 3 === 2 ? j - 2 : j + 1];
      const key = Math.min(a, b) * 100000 + Math.max(a, b);
      used.add(a);
      edges.set(key, (edges.get(key) || 0) + (a > b ? 1 : -1));
      count.set(key, (count.get(key) || 0) + 1);
    }
    assert.equal(used.size, g.attributes.position.count);
    assert.ok([...edges.values()].every((v) => v === 0));
    assert.ok([...count.values()].every((v) => v === 2));
    assert.equal(used.size - edges.size + ind.length / 3, 2);
    console.log(
      `${colossal ? "Colossal" : "Normal"} Tree ${i}: ${used.size} vertices, paired edges, Euler characteristic 2`,
    );
  }
}

for (const seed of [48271, 2, 16, 9527]) {
  const c = course(seed);
  assert.ok(c.routes.length >= 4, "Expected split-pathway routes");
  for (const rt of c.routes) {
    assert.ok(rt.length > 25, `Route ${rt.id} too short`);
  }
  const mainEnd = c.routes[0].line[c.routes[0].line.length - 1];
  assert.ok(mainEnd.distanceTo(c.exitPos) < 1e-3, "Main route must reach exitPos");
  console.log(
    `Seed ${seed}: ${c.routes.length} routes (${c.routes.map((r) => `${r.id}=${r.length.toFixed(0)}m`).join(", ")}) -> 1 exit; river=${c.riverCurve.getLength().toFixed(0)}m`,
  );
}
