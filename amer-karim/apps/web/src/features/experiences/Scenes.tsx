import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface Body {
  radius: number;
  distance: number;
  speed: number;
  color: string;
  tilt: number;
}

const bodies: Body[] = [
  { radius: 0.32, distance: 2.2, speed: 0.9, color: '#8fb6ff', tilt: 0 },
  { radius: 0.48, distance: 3.6, speed: 0.55, color: '#f08a24', tilt: 0.3 },
  { radius: 0.62, distance: 5.1, speed: 0.34, color: '#c8d3e2', tilt: -0.2 },
];

function OrbitScene() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    refs.current.forEach((mesh, index) => {
      const body = bodies[index];
      if (!mesh) return;
      const angle = time * body.speed;
      mesh.position.set(Math.cos(angle) * body.distance, Math.sin(angle) * body.distance * body.tilt, Math.sin(angle) * body.distance);
    });
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 0, 0]} intensity={2.4} color="#ffb765" />
      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial color="#f7c96b" emissive="#f08a24" emissiveIntensity={0.6} />
      </mesh>
      {bodies.map((body, index) => (
        <group key={body.color + index}>
          <mesh ref={(node) => { refs.current[index] = node; }}>
            <sphereGeometry args={[body.radius, 32, 32]} />
            <meshStandardMaterial color={body.color} roughness={0.45} metalness={0.15} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[body.distance - 0.004, body.distance + 0.004, 96]} />
            <meshBasicMaterial color="#2b3a52" side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function LatticeScene() {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    const list: [number, number, number][] = [];
    for (let x = -2; x <= 2; x += 1) {
      for (let y = -2; y <= 2; y += 1) {
        for (let z = -2; z <= 2; z += 1) {
          list.push([x * 1.05, y * 1.05, z * 1.05]);
        }
      }
    }
    return list;
  }, []);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.22;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.16) * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} />
      <group ref={group}>
        {nodes.map(([x, y, z], index) => (
          <mesh key={`${x}-${y}-${z}`} position={[x, y, z]}>
            <boxGeometry args={[0.34, 0.34, 0.34]} />
            <meshStandardMaterial
              color={index % 7 === 0 ? '#f08a24' : '#7f93b3'}
              roughness={0.35}
              metalness={0.35}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

function FieldScene() {
  const arrows = useMemo(() => {
    const list: { position: [number, number, number]; direction: [number, number, number]; strength: number }[] = [];
    for (let x = -3; x <= 3; x += 0.75) {
      for (let y = -2; y <= 2; y += 0.75) {
        const length = Math.hypot(x, y) || 1;
        const magnitude = Math.min(1.4, 1.8 / (length * length));
        list.push({
          position: [x, y, 0],
          direction: [-x / length, -y / length, 0],
          strength: magnitude,
        });
      }
    }
    return list;
  }, []);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 0, 5]} intensity={1.2} />
      <mesh>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshStandardMaterial color="#f08a24" emissive="#f08a24" emissiveIntensity={0.5} />
      </mesh>
      {arrows.map((arrow, index) => {
        const angle = Math.atan2(arrow.direction[1], arrow.direction[0]);
        return (
          <mesh key={index} position={arrow.position} rotation={[0, 0, angle - Math.PI / 2]} scale={[1, 1, 1]}>
            <coneGeometry args={[0.05, 0.16 + arrow.strength * 0.2, 8]} />
            <meshStandardMaterial color={arrow.strength > 0.7 ? '#9fd0ff' : '#5d7c9e'} />
          </mesh>
        );
      })}
    </>
  );
}

export default function Scenes({ variant }: { variant: 'orbit' | 'lattice' | 'field' }) {
  return (
    <Canvas camera={{ position: [0, 2.4, 8.4], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={['#05080f']} />
      {variant === 'orbit' ? <OrbitScene /> : null}
      {variant === 'lattice' ? <LatticeScene /> : null}
      {variant === 'field' ? <FieldScene /> : null}
      <OrbitControls enablePan={false} minDistance={4} maxDistance={14} autoRotate={false} />
    </Canvas>
  );
}
