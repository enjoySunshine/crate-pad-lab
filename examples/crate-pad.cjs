const C = require('../dist/cannon-es.cjs.js');

function num(v) {
  return Math.abs(v) > 1e20 ? 'inf' : v.toFixed(0);
}

const world = new C.World({ gravity: new C.Vec3(0, 0, 0) });
world.broadphase = new C.GridBroadphase(new C.Vec3(-10, -10, -10), new C.Vec3(10, 10, 10), 5, 5, 5);
world.addBody(new C.Body({ mass: 0, shape: new C.Box(new C.Vec3(1, 1, 1)) }));
world.addBody(new C.Body({
  mass: 1,
  shape: new C.Box(new C.Vec3(1, 1, 1)),
  position: new C.Vec3(1.5, 0, 0),
}));

const left = [];
const right = [];
world.broadphase.collisionPairs(world, left, right);
const bad = left.filter((a, i) => !a || !right[i]).length;
let touch = 'bad';
if (bad === 0) {
  const found = [];
  world.narrowphase.getContacts(left, right, world, found, [], [], []);
  touch = String(found.length);
}

const pad = new C.Body({
  mass: 0,
  position: new C.Vec3(10, 0, 0),
  shape: new C.Heightfield([[0, 2], [1, 5]], { elementSize: 1 }),
});
pad.updateAABB();
const ball = new C.Body({ mass: 1, shape: new C.Sphere(0.5) });
ball.updateAABB();

function triple(v) {
  return [v.x, v.y, v.z].map(num).join(' ');
}

process.stdout.write('pair-count ' + left.length + '\n');
process.stdout.write('pair-bad ' + bad + '\n');
process.stdout.write('pair-touch ' + touch + '\n');
process.stdout.write('pad-min ' + triple(pad.aabb.lowerBound) + '\n');
process.stdout.write('pad-max ' + triple(pad.aabb.upperBound) + '\n');
process.stdout.write('ball-min ' + [ball.aabb.lowerBound.x, ball.aabb.lowerBound.y, ball.aabb.lowerBound.z].map((v) => v.toFixed(1)).join(' ') + '\n');
process.stdout.write('ball-max ' + [ball.aabb.upperBound.x, ball.aabb.upperBound.y, ball.aabb.upperBound.z].map((v) => v.toFixed(1)).join(' ') + '\n');
