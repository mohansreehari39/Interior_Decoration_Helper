/**
 * A single rectangular room with a door gap, used until the real
 * plan-parsing pipeline (Milestone 1 backend) can generate an actual glTF
 * scene from an uploaded floor plan. Lets the viewer/walkthrough UI be
 * built and tested end-to-end today.
 */
const WIDTH = 6;
const DEPTH = 4;
const HEIGHT = 2.7;
const WALL_THICKNESS = 0.15;
const DOOR_WIDTH = 1;

export function PlaceholderRoom() {
  const wallMaterial = (
    <meshStandardMaterial color="#e8e4da" roughness={0.9} />
  );

  const frontWallSegmentWidth = (WIDTH - DOOR_WIDTH) / 2;

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[WIDTH, DEPTH]} />
        <meshStandardMaterial color="#c9bfa8" roughness={1} />
      </mesh>

      {/* Back wall (north) */}
      <mesh position={[0, HEIGHT / 2, -DEPTH / 2]} castShadow receiveShadow>
        <boxGeometry args={[WIDTH, HEIGHT, WALL_THICKNESS]} />
        {wallMaterial}
      </mesh>

      {/* Left wall (west) */}
      <mesh position={[-WIDTH / 2, HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[WALL_THICKNESS, HEIGHT, DEPTH]} />
        {wallMaterial}
      </mesh>

      {/* Right wall (east) */}
      <mesh position={[WIDTH / 2, HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[WALL_THICKNESS, HEIGHT, DEPTH]} />
        {wallMaterial}
      </mesh>

      {/* Front wall (south) with a door gap in the middle */}
      <mesh
        position={[
          -(DOOR_WIDTH / 2 + frontWallSegmentWidth / 2),
          HEIGHT / 2,
          DEPTH / 2,
        ]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[frontWallSegmentWidth, HEIGHT, WALL_THICKNESS]} />
        {wallMaterial}
      </mesh>
      <mesh
        position={[
          DOOR_WIDTH / 2 + frontWallSegmentWidth / 2,
          HEIGHT / 2,
          DEPTH / 2,
        ]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[frontWallSegmentWidth, HEIGHT, WALL_THICKNESS]} />
        {wallMaterial}
      </mesh>
    </group>
  );
}

export const ROOM_BOUNDS = {
  minX: -WIDTH / 2 + WALL_THICKNESS,
  maxX: WIDTH / 2 - WALL_THICKNESS,
  minZ: -DEPTH / 2 + WALL_THICKNESS,
  maxZ: DEPTH / 2 - WALL_THICKNESS,
};
