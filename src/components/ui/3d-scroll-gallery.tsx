"use client";

import React, { useRef, useMemo, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html, Plane } from "@react-three/drei";
import { useScroll, useTransform, useSpring, motion } from "motion/react";

type Card = {
  id: string;
  imageUrl: string;
  title: string;
  zBase: number;
  xOffset: number;
  yOffset: number;
};

// We will pass scrollYProgress down from the parent
function FloatingCards({ scrollYProgress }: { scrollYProgress: any }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Use a spring to smooth the scroll value slightly so the 3d move is buttery
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 60, damping: 25, mass: 0.5, restDelta: 0.0001 });
  
  const cards: Card[] = useMemo(() => {
    const rawCards = [
      { id: "1", imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", title: "PROJECT ALPHA" },
      { id: "2", imageUrl: "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2487&auto=format&fit=crop", title: "NEON DREAMS" },
      { id: "3", imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop", title: "CYBER PUNK" },
      { id: "4", imageUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2487&auto=format&fit=crop", title: "VINTAGE" },
      { id: "5", imageUrl: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=2670&auto=format&fit=crop", title: "MINIMAL" },
      { id: "6", imageUrl: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2670&auto=format&fit=crop", title: "ABSTRACT 01" },
      { id: "7", imageUrl: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2487&auto=format&fit=crop", title: "ABSTRACT 02" },
      { id: "8", imageUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2670&auto=format&fit=crop", title: "BRUTALISM" },
      { id: "9", imageUrl: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?q=80&w=2487&auto=format&fit=crop", title: "RAIN" },
      { id: "10", imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2671&auto=format&fit=crop", title: "PORTRAIT" },
      { id: "11", imageUrl: "https://images.unsplash.com/photo-1495954484750-af469f2f9be5?q=80&w=2670&auto=format&fit=crop", title: "NATURE" },
      { id: "12", imageUrl: "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=2670&auto=format&fit=crop", title: "STREET" },
      { id: "13", imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2694&auto=format&fit=crop", title: "LIGHT" },
      { id: "14", imageUrl: "https://images.unsplash.com/photo-1510906233591-11d40a2bb035?q=80&w=2670&auto=format&fit=crop", title: "DARK" },
      { id: "15", imageUrl: "https://images.unsplash.com/photo-1482160549825-59d1b23cb208?q=80&w=2669&auto=format&fit=crop", title: "MUSEUM" },
    ];

    // Distribute them in Z depth. The camera is at Z=10.
    // They start deep inside (e.g. Z = -50) and come forward.
    return rawCards.map((c, i) => {
      const RANGE = 150;
      // Start z from 0 going backwards
      const zBase = -((i+1) * 8); 
      // Add some chaos to X and Y
      // We want to leave a bit of a hole in the center where the camera flies through
      const angle = (i * 1.5) + Math.random();
      const radius = 4 + Math.random() * 6;
      
      return {
        ...c,
        zBase,
        xOffset: Math.cos(angle) * radius,
        yOffset: Math.sin(angle) * (radius * 0.6), // squish y a bit
      };
    });
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // We map progress (0 to 1) to a huge Z movement.
    // The gallery scroll section will take up say 0 -> 0.6 of the full page height.
    // So 0.6 * RANGE = total Z movement.
    const progress = smoothScroll.get() as number;
    
    // Max movement is enough to push the furthest card past the camera
    // Furthest is ~ -120 zBase, so we need to move camera or group roughly 135 units.
    const zMove = progress * 135;
    
    groupRef.current.position.z = zMove;
    
    // Slight sway
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 1;
    groupRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.5;
  });

  return (
    <group ref={groupRef}>
      {cards.map((card) => (
        <SingleCard key={card.id} card={card} />
      ))}
    </group>
  );
}

function SingleCard({ card }: { card: Card }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Slowly rotate the card
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + parseFloat(card.id)) * 0.1;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.5 + parseFloat(card.id)) * 0.1;
    }
  });

  return (
    <group position={[card.xOffset, card.yOffset, card.zBase]}>
      <Plane
        ref={meshRef}
        args={[4.5, 6]}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = "auto"; }}
      >
        <meshBasicMaterial transparent opacity={0} />
      </Plane>
      <Html
        transform
        distanceFactor={10}
        position={[0, 0, 0.01]}
        style={{
          transition: "all 0.3s ease",
          transform: hovered ? "scale(1.05)" : "scale(1)",
          pointerEvents: "none",
        }}
        occlude="blending"
      >
        <div
          className="w-52 h-72 rounded-2xl overflow-hidden bg-[#121212] p-2 select-none border transition-colors duration-500"
          style={{
            borderColor: hovered ? "rgba(49,184,198,0.5)" : "rgba(255,255,255,0.1)", // Elegant cyan highlight
            boxShadow: hovered ? "0 40px 100px rgba(49,184,198,0.2)" : "20px 20px 50px rgba(0,0,0,0.5)" // Elegant soft shadow
          }}
        >
          <div className="relative w-full h-[80%] overflow-hidden bg-[#0a0a0a] rounded-xl grayscale hover:grayscale-0 transition-all duration-700">
            <img
              src={card.imageUrl}
              alt={card.title}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-white font-display uppercase tracking-wider text-sm font-bold truncate">{card.title}</p>
            <span className="text-[#31b8c6] font-mono text-[10px] hidden sm:block opacity-70">
              0{card.id}
            </span>
          </div>
        </div>
      </Html>
    </group>
  );
}

export function ImageGallery3D({ scrollYProgress }: { scrollYProgress: any }) {
  return (
    <div className="w-[110vw] h-[110vh] left-[-5vw] top-[-5vh] fixed pointer-events-none z-0 bg-[#050505]">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        style={{ pointerEvents: "auto" }} // Allows interacting with the canvas
      >
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <FloatingCards scrollYProgress={scrollYProgress} />
      </Canvas>
    </div>
  );
}
