import { PointerLockControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import { ROOM_BOUNDS } from "./PlaceholderRoom";

const MOVE_SPEED = 3; // meters per second
const EYE_HEIGHT = 1.6;

/** First-person WASD walkthrough, clamped to stay inside the room bounds. */
export function WalkControls() {
  const { camera } = useThree();
  const keysPressed = useRef<Record<string, boolean>>({});

  useEffect(() => {
    camera.position.set(0, EYE_HEIGHT, ROOM_BOUNDS.maxZ - 0.5);

    const onKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [camera]);

  const forward = new Vector3();
  const right = new Vector3();

  useFrame((_, delta) => {
    const keys = keysPressed.current;
    const step = MOVE_SPEED * delta;

    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, camera.up).normalize();

    if (keys["KeyW"] || keys["ArrowUp"]) camera.position.addScaledVector(forward, step);
    if (keys["KeyS"] || keys["ArrowDown"]) camera.position.addScaledVector(forward, -step);
    if (keys["KeyD"] || keys["ArrowRight"]) camera.position.addScaledVector(right, step);
    if (keys["KeyA"] || keys["ArrowLeft"]) camera.position.addScaledVector(right, -step);

    camera.position.x = Math.min(
      ROOM_BOUNDS.maxX,
      Math.max(ROOM_BOUNDS.minX, camera.position.x),
    );
    camera.position.z = Math.min(
      ROOM_BOUNDS.maxZ,
      Math.max(ROOM_BOUNDS.minZ, camera.position.z),
    );
    camera.position.y = EYE_HEIGHT;
  });

  return <PointerLockControls />;
}
