import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

function StarNode({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.17, 20, 20]} />
      <meshStandardMaterial color="#68a0ff" emissive="#4f7eff" emissiveIntensity={0.8} />
    </mesh>
  );
}

export default function Universe() {
  return (
    <div className="universe-shell">
      <Canvas camera={{ position: [0, 5, 12], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 10]} intensity={1} />
        <Stars radius={50} depth={20} count={3000} factor={4} saturation={0} fade />
        <StarNode position={[-3, 1.2, -1]} />
        <StarNode position={[2.4, 0.5, -2.2]} />
        <StarNode position={[1, -2.4, 1.3]} />
        <OrbitControls enablePan enableZoom enableRotate minDistance={6} maxDistance={25} />
      </Canvas>
      <div className="universe-label">
        <strong>3D Universe</strong>
        <p>Drag to explore your connected workspace.</p>
      </div>
    </div>
  );
}
