import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { RefObject } from "react";
import { PlaceholderRoom } from "./PlaceholderRoom";
import { WalkControls } from "./WalkControls";

export type CameraMode = "walk" | "orbit";

interface SceneCanvasProps {
  mode: CameraMode;
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

export function SceneCanvas({ mode, canvasRef }: SceneCanvasProps) {
  return (
    <Canvas
      shadows
      gl={{ preserveDrawingBuffer: true }}
      camera={{ fov: 70, position: [0, 1.6, 3] }}
      onCreated={({ gl }) => {
        canvasRef.current = gl.domElement;
      }}
    >
      <color attach="background" args={["#dce7f2"]} />
      <hemisphereLight intensity={0.6} groundColor="#b9a98a" />
      <directionalLight
        position={[4, 6, 2]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      <PlaceholderRoom />

      {mode === "walk" ? (
        <WalkControls />
      ) : (
        <OrbitControls
          makeDefault
          target={[0, 1, 0]}
          minDistance={1}
          maxDistance={15}
          maxPolarAngle={Math.PI / 2 - 0.02}
        />
      )}
    </Canvas>
  );
}
