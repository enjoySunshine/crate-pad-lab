import { Vec3 } from '../math/Vec3'
import { Box } from '../shapes/Box'
import { Body } from '../objects/Body'
import { World } from '../world/World'
import { GridBroadphase } from './GridBroadphase'
import type { ContactEquation } from '../equations/ContactEquation'

describe('GridBroadphase', () => {
  test('collisionPairs returns unique, fully populated pairs', () => {
    const world = new World({ gravity: new Vec3(0, 0, 0) })
    world.broadphase = new GridBroadphase(new Vec3(-10, -10, -10), new Vec3(10, 10, 10), 5, 5, 5)

    // Two overlapping boxes that land in several of the same grid bins,
    // so the broadphase produces duplicate candidate pairs internally.
    world.addBody(new Body({ mass: 0, shape: new Box(new Vec3(1, 1, 1)) }))
    world.addBody(
      new Body({
        mass: 1,
        shape: new Box(new Vec3(1, 1, 1)),
        position: new Vec3(1.5, 0, 0),
      })
    )

    const pairs1: Body[] = []
    const pairs2: Body[] = []
    world.broadphase.collisionPairs(world, pairs1, pairs2)

    expect(pairs1.length).toBe(1)
    expect(pairs2.length).toBe(1)
    expect(pairs1.every((body) => body instanceof Body)).toBe(true)
    expect(pairs2.every((body) => body instanceof Body)).toBe(true)
  })

  test('narrowphase finds the box-box contacts for the unique pair', () => {
    const world = new World({ gravity: new Vec3(0, 0, 0) })
    world.broadphase = new GridBroadphase(new Vec3(-10, -10, -10), new Vec3(10, 10, 10), 5, 5, 5)

    world.addBody(new Body({ mass: 0, shape: new Box(new Vec3(1, 1, 1)) }))
    world.addBody(
      new Body({
        mass: 1,
        shape: new Box(new Vec3(1, 1, 1)),
        position: new Vec3(1.5, 0, 0),
      })
    )

    const pairs1: Body[] = []
    const pairs2: Body[] = []
    world.broadphase.collisionPairs(world, pairs1, pairs2)

    const contacts: ContactEquation[] = []
    world.narrowphase.getContacts(pairs1, pairs2, world, contacts, [], [], [])

    expect(contacts.length).toBe(4)
  })
})
