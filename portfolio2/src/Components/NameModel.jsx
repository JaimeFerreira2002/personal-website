import { useGLTF, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

function NameModel() {
  const gltf = useGLTF("src/assets/3D/name.glb");

  if (!gltf?.scene) return null; // Wait until the scene is loaded

  const scene = gltf.scene.clone(); // clone to avoid mutating cached scene

  // Enable transparency and set color
  scene.traverse((child) => {
    if (child.isMesh) {
      child.material.transparent = true;
      child.material.opacity = 0.1;
      child.material.color.set("#ffffff"); // white letters
    }
  });

  return <primitive object={scene} scale={1} position={[-3, 0, 0]} />;
}

export default function NameCanvas() {
  return (
    <Canvas
      style={{ position: "absolute", top: 0, left: 0 }}
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ alpha: true }}
    >
      <ambientLight intensity={5} />
      <spotLight position={[5, 5, 5]} intensity={1.5} color="#ff00ff" />
      <spotLight position={[-5, -5, 5]} intensity={1.5} color="#00ffff" />
      <Suspense fallback={null}>
        <NameModel />
        {/* OrbitControls for interactive rotation */}
        <OrbitControls
          enableZoom={false}         // disable zoom
          enablePan={false}          // disable pan
          maxPolarAngle={Math.PI / 2.5} // limit vertical rotation
          minPolarAngle={Math.PI / 2.5} // limit vertical rotation
          maxAzimuthAngle={0.2}      // limit horizontal rotation
          minAzimuthAngle={-0.2}     // limit horizontal rotation
        />
      </Suspense>
    </Canvas>
  );
}
