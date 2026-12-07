import { Vec3 } from '../math/Vec3'
import { Quaternion } from '../math/Quaternion'
import { Heightfield } from './Heightfield'

describe('Heightfield', () => {
  test('calculateWorldAABB wraps its own data footprint and heights', () => {
    const elementSize = 1
    const heightfield = new Heightfield(
      [
        [0, 2],
        [1, 5],
      ],
      { elementSize }
    )

    const min = new Vec3()
    const max = new Vec3()
    heightfield.calculateWorldAABB(new Vec3(10, 0, 0), new Quaternion(), min, max)

    // Two by two data points span a single element along x and y.
    expect(min).toMatchObject(new Vec3(10, 0, 0))
    expect(max).toMatchObject(new Vec3(11, 1, 5))
  })

  test('calculateWorldAABB rotates the bounds with the body quaternion', () => {
    const heightfield = new Heightfield(
      [
        [0, 0],
        [0, 0],
      ],
      { elementSize: 1 }
    )

    const min = new Vec3()
    const max = new Vec3()
    const quaternion = new Quaternion().setFromAxisAngle(new Vec3(0, 0, 1), Math.PI / 2)
    heightfield.calculateWorldAABB(new Vec3(0, 0, 0), quaternion, min, max)

    // The unit square rotated 90 degrees around z still spans one unit on x/y.
    expect(min.x).toBeCloseTo(-1)
    expect(min.y).toBeCloseTo(0)
    expect(min.z).toBe(0)
    expect(max.x).toBeCloseTo(0)
    expect(max.y).toBeCloseTo(1)
    expect(max.z).toBe(0)
  })

  test('calculateWorldAABB no longer reports infinite bounds', () => {
    const heightfield = new Heightfield([[0]], { elementSize: 1 })

    const min = new Vec3()
    const max = new Vec3()
    heightfield.calculateWorldAABB(new Vec3(0, 0, 0), new Quaternion(), min, max)

    expect(Number.isFinite(min.x)).toBe(true)
    expect(Number.isFinite(min.y)).toBe(true)
    expect(Number.isFinite(min.z)).toBe(true)
    expect(Number.isFinite(max.x)).toBe(true)
    expect(Number.isFinite(max.y)).toBe(true)
    expect(Number.isFinite(max.z)).toBe(true)
  })
})
