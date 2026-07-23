import { describe, it, expect } from 'vitest';
import { Cylinder, Body, World, Plane, Vec3 } from 'cannon-es';

/**
 * Regression: without fixedRotation, character cylinders tip over under lateral force.
 * That made agents look like they "disappeared" while still existing in the world.
 * // [TRACE: debug_20260723_ai_bot_disappear.md]
 */
describe('character physics upright contract', () => {
  function makeWorld(fixedRotation: boolean) {
    const world = new World({ gravity: new Vec3(0, -9.82, 0) });
    const ground = new Body({ mass: 0 });
    ground.addShape(new Plane());
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    ground.position.set(0, -1, 0);
    world.addBody(ground);

    const body = new Body({ mass: 1, shape: new Cylinder(0.5, 0.5, 2, 8) });
    body.position.set(0, 2, 0);
    body.linearDamping = 0.4;
    if (fixedRotation) {
      body.fixedRotation = true;
      body.updateMassProperties();
    }
    world.addBody(body);
    return { world, body };
  }

  it('tips without fixedRotation under lateral force', () => {
    const { world, body } = makeWorld(false);
    for (let i = 0; i < 240; i++) {
      if (i > 40) body.applyForce(new Vec3(250, 0, 0));
      world.step(1 / 60);
    }
    const tipped =
      Math.abs(body.quaternion.x) > 0.05 || Math.abs(body.quaternion.z) > 0.05;
    expect(tipped || body.position.y > 0.2).toBe(true);
  });

  it('stays upright and on the plane with fixedRotation', () => {
    const { world, body } = makeWorld(true);
    for (let i = 0; i < 240; i++) {
      if (i > 40) body.applyForce(new Vec3(250, 0, 0));
      world.step(1 / 60);
    }
    expect(Math.abs(body.quaternion.x)).toBeLessThan(0.01);
    expect(Math.abs(body.quaternion.z)).toBeLessThan(0.01);
    expect(body.position.y).toBeGreaterThan(-0.5);
    expect(body.position.y).toBeLessThan(0.5);
  });

  it('recovers when y is clamped after tunneling', () => {
    const { world, body } = makeWorld(true);
    body.position.y = -20;
    // Mimic RigidBody minY failsafe
    if (body.position.y < -5) {
      body.position.y = 2;
      body.velocity.set(0, 0, 0);
    }
    for (let i = 0; i < 120; i++) world.step(1 / 60);
    expect(body.position.y).toBeGreaterThan(-0.5);
  });
});
