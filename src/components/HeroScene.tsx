"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Float, Environment, ContactShadows } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Rig() {
    const { camera, mouse } = useThree();
    const vec = new THREE.Vector3();
    return useFrame(() => {
        camera.position.lerp(vec.set(mouse.x * 2, mouse.y * 1, 5), 0.05);
        camera.lookAt(0, 0, 0);
    });
}

function FloatingIcons() {
    const icons = useMemo(() => {
        return new Array(10).fill(0).map(() => ({
            position: [
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 5,
            ] as [number, number, number],
            speed: Math.random() + 0.5,
            scale: Math.random() * 0.2 + 0.1,
        }));
    }, []);

    return (
        <>
            {icons.map((icon, i) => (
                <Float key={i} speed={icon.speed} rotationIntensity={2} floatIntensity={2}>
                    <mesh position={icon.position} scale={icon.scale}>
                        <octahedronGeometry />
                        <meshStandardMaterial color={i % 2 === 0 ? "#a855f7" : "#06b6d4"} emissive={i % 2 === 0 ? "#a855f7" : "#06b6d4"} emissiveIntensity={2} />
                    </mesh>
                </Float>
            ))}
        </>
    );
}

function CentralCore() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere ref={meshRef} args={[1, 100, 100]} scale={1.5}>
                <MeshDistortMaterial
                    color="#a855f7"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0}
                    emissive="#3b82f6"
                    emissiveIntensity={0.2}
                />
            </Sphere>
        </Float>
    );
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }} dpr={[1, 2]}>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#a855f7" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />

                <CentralCore />
                <FloatingIcons />

                <Rig />
                <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
            </Canvas>
        </div>
    );
}
