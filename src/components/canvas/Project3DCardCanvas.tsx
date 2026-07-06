import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box } from 'lucide-react';

interface Project3DCardCanvasProps {
  meshType: 'torus' | 'icosahedron' | 'knot' | 'cube' | 'sphere';
  color: string;
  secondaryColor: string;
  isHovered: boolean;
}

export const Project3DCardCanvas: React.FC<Project3DCardCanvasProps> = ({
  meshType,
  color,
  secondaryColor,
  isHovered
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(isHovered);
  isHoveredRef.current = isHovered;
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasError) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: false
      });
    } catch (err) {
      console.warn('Project3DCardCanvas WebGL context creation failed:', err);
      setHasError(true);
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    
    const domElement = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn('Project3DCardCanvas WebGL context lost');
      setHasError(true);
    };
    domElement.addEventListener('webglcontextlost', handleContextLost, false);

    container.appendChild(domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 4.2;

    const group = new THREE.Group();
    scene.add(group);

    let geom: THREE.BufferGeometry;
    switch (meshType) {
      case 'knot':
        geom = new THREE.TorusKnotGeometry(0.85, 0.28, 64, 12);
        break;
      case 'torus':
        geom = new THREE.TorusGeometry(1.0, 0.35, 16, 40);
        break;
      case 'icosahedron':
        geom = new THREE.IcosahedronGeometry(1.1, 1);
        break;
      case 'cube':
        geom = new THREE.BoxGeometry(1.4, 1.4, 1.4);
        break;
      case 'sphere':
      default:
        geom = new THREE.SphereGeometry(1.1, 24, 24);
        break;
    }

    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      metalness: 0.2,
      roughness: 0.1,
      transmission: 0.7,
      transparent: true,
      opacity: 0.9,
      ior: 1.4
    });

    const mesh = new THREE.Mesh(geom, mat);
    group.add(mesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(secondaryColor),
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const wireMesh = new THREE.Mesh(geom.clone(), wireMat);
    wireMesh.scale.set(1.04, 1.04, 1.04);
    group.add(wireMesh);

    // Light
    const p1 = new THREE.PointLight(new THREE.Color(color), 3, 10);
    p1.position.set(2, 2, 2);
    scene.add(p1);

    const p2 = new THREE.PointLight(new THREE.Color(secondaryColor), 2, 10);
    p2.position.set(-2, -2, 2);
    scene.add(p2);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const speed = isHoveredRef.current ? 0.025 : 0.008;
      group.rotation.x += speed;
      group.rotation.y += speed * 1.2;

      if (isHoveredRef.current) {
        group.scale.x += (1.15 - group.scale.x) * 0.1;
        group.scale.y += (1.15 - group.scale.y) * 0.1;
        group.scale.z += (1.15 - group.scale.z) * 0.1;
      } else {
        group.scale.x += (1.0 - group.scale.x) * 0.1;
        group.scale.y += (1.0 - group.scale.y) * 0.1;
        group.scale.z += (1.0 - group.scale.z) * 0.1;
      }

      renderer.render(scene, camera);
    };

    reqId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(reqId);
      ro.disconnect();
      domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.dispose();
      geom.dispose();
      mat.dispose();
      wireMat.dispose();
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, [meshType, color, secondaryColor, hasError]);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/90 rounded-2xl p-4 relative overflow-hidden text-center">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center border-2 border-dashed animate-spin-slow mb-2"
          style={{ borderColor: color, boxShadow: `0 0 30px ${color}40` }}
        >
          <Box className="w-10 h-10 animate-bounce" style={{ color: secondaryColor }} />
        </div>
        <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
          3D SHADER ACTIVE
        </span>
        <span className="text-[10px] text-slate-400 font-mono">
          {meshType.toUpperCase()} GEOMETRY
        </span>
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full absolute inset-0 pointer-events-none" />;
};
