import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Float, PresentationControls, Environment } from '@react-three/drei';

// Assuming the file path is correct based on the task description
import controllerUrl from '../assets/3D Models/white_and_green_xbox_controller.glb?url';

function Model({ url, onClick, onPointerOver, onPointerOut }) {
  const { scene } = useGLTF(url);
  
  // Clone or directly use the scene. We'll use the scene directly.
  return (
    <primitive 
      object={scene} 
      scale={0.5} 
      position={[0, 0, 0]} 
      onClick={(e) => {
        // Prevent default to avoid dragging being counted as click if needed
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onPointerOver();
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onPointerOut();
      }}
    />
  );
}

// Preload the model
useGLTF.preload(controllerUrl);

export default function XboxModel() {
  const [hovered, setHovered] = useState(false);
  const [isAbsolute, setIsAbsolute] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useEffect(() => {
    // Switch to absolute positioning when contact section scrolls into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsAbsolute(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0, // Trigger as soon as contact section touches viewport
      }
    );

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      observer.observe(contactSection);
    }

    return () => {
      if (contactSection) {
        observer.unobserve(contactSection);
      }
    };
  }, []);

  const handleClick = () => {
    window.location.href = '/folio/';
  };

  return (
    <div 
      className="xbox-model-wrapper"
      style={{
        position: isAbsolute ? 'absolute' : 'fixed',
        pointerEvents: 'auto',
      }}
    >
      {/* Hand-drawn arrow and text */}
      <div 
        style={{
          position: 'absolute',
          top: '-50px',
          left: '-50px',
          width: '400px',
          height: '400px',
          pointerEvents: 'none',
          color: 'var(--color-text)',
          zIndex: -1,
        }}
      >
        <svg 
          width="400" 
          height="400" 
          viewBox="0 0 400 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: 'absolute', top: '0px', left: '0px' }}
        >
          {/* Arrow starts at (280, 80) above text, arches up and left, points to (130, 160) top-left of controller */}
          <path 
            d="M 280 80 C 260 0, 80 40, 130 160" 
            stroke="currentColor" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
            strokeDasharray="8 8" 
            fill="none"
          />
          {/* Arrowhead pointing down-right at (130, 160) */}
          <path 
            d="M 130 160 L 115 145 M 130 160 L 132 142" 
            stroke="currentColor" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
            fill="none"
          />
        </svg>
        <div style={{
          position: 'absolute',
          top: '90px',
          left: '220px',
          fontFamily: '"Comic Sans MS", "Chalkboard SE", "Marker Felt", cursive',
          fontSize: '0.85rem',
          lineHeight: '1.25',
          transform: 'rotate(-4deg)',
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))',
          textAlign: 'center',
          width: '120px',
        }}>
          click here for<br/>gamified portfolio
        </div>
      </div>
      <Canvas camera={{ position: [0, 0, 1.5], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <Environment preset="city" />
        
        <PresentationControls
          global={false} // Spin only when dragging on the canvas
          cursor={true}
          snap={true} // Snap-back to original position
          speed={1.5}
          zoom={1}
          rotation={[0.2, -Math.PI / 4, 0]} // Initial rotation
          polar={[-Math.PI / 3, Math.PI / 3]} // Vertical limits
          azimuth={[-Infinity, Infinity]} // Allow infinite rotation on Y axis
        >
          <Float
            speed={2} // Animation speed
            rotationIntensity={0.5} // XYZ rotation intensity
            floatIntensity={1.5} // Up/down float intensity
          >
            <Model 
              url={controllerUrl} 
              onClick={handleClick}
              onPointerOver={() => setHovered(true)}
              onPointerOut={() => setHovered(false)}
            />
          </Float>
        </PresentationControls>
      </Canvas>
    </div>
  );
}
