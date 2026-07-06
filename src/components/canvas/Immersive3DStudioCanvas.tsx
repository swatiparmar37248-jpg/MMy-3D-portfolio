import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Bot, Sparkles, Cpu, Globe, Laptop, Smartphone, Box, Code2, Disc } from 'lucide-react';

export type ScenePreset = 'all' | 'earth' | 'laptop' | 'phone' | 'robot' | 'hypercube' | 'codeblocks';

interface Immersive3DStudioCanvasProps {
  activeScene: ScenePreset;
  primaryColor?: string;
  accentColor?: string;
  enableShadows?: boolean;
  enableBloom?: boolean;
  enableReflection?: boolean;
  particleCount?: number;
  rotationSpeed?: number;
}

export const Immersive3DStudioCanvas: React.FC<Immersive3DStudioCanvasProps> = ({
  activeScene,
  primaryColor = '#00E5FF',
  accentColor = '#7C3AED',
  enableShadows = true,
  enableBloom = true,
  enableReflection = true,
  particleCount = 1500,
  rotationSpeed = 1
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isDragging: false, lastX: 0, lastY: 0, rotX: 0, rotY: 0 });
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasError) return;

    // --- 1. SCENE & CAMERA SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.035);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2.2, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false
      });
    } catch (e) {
      console.warn('WebGL Creation Failed:', e);
      setHasError(true);
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.shadowMap.enabled = enableShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const domElement = renderer.domElement;
    container.appendChild(domElement);

    // --- 2. PROCEDURAL HDRI STUDIO ENVIRONMENT MAP ---
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const createStudioHDRICanvas = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(0.5, '#020617');
        grad.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Studio Overhead Softbox Lights
        ctx.fillStyle = '#ffffff';
        ctx.filter = 'blur(20px)';
        ctx.beginPath();
        ctx.arc(256, 60, 80, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = primaryColor;
        ctx.beginPath();
        ctx.arc(100, 180, 70, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(400, 180, 70, 0, Math.PI * 2);
        ctx.fill();
      }
      return new THREE.CanvasTexture(canvas);
    };

    const hdriTexture = createStudioHDRICanvas();
    const envMap = pmremGenerator.fromEquirectangular(hdriTexture).texture;
    scene.environment = envMap;
    hdriTexture.dispose();
    pmremGenerator.dispose();

    // --- 3. LIGHTING SETUP (Soft Studio + Directional Shadows + Neon Point Lights) ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight.position.set(4, 8, 5);
    dirLight.castShadow = enableShadows;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 25;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    // Cyan & Magenta Accent Lights
    const cyanPointLight = new THREE.PointLight(new THREE.Color(primaryColor), 4.5, 20);
    cyanPointLight.position.set(-3.5, 2.5, 2);
    scene.add(cyanPointLight);

    const magentaPointLight = new THREE.PointLight(new THREE.Color(accentColor), 4.5, 20);
    magentaPointLight.position.set(3.5, -1, 2);
    scene.add(magentaPointLight);

    // --- 4. INTERACTIVE REFLECTIVE GROUND GRID FLOOR ---
    const gridGroup = new THREE.Group();
    scene.add(gridGroup);

    // Reflective Floor
    const floorGeom = new THREE.PlaneGeometry(30, 30, 40, 40);
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x020617),
      roughness: enableReflection ? 0.15 : 0.6,
      metalness: enableReflection ? 0.85 : 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9
    });
    const floorMesh = new THREE.Mesh(floorGeom, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.2;
    floorMesh.receiveShadow = enableShadows;
    gridGroup.add(floorMesh);

    // Animated Grid Overlay
    const gridHelper = new THREE.GridHelper(30, 30, new THREE.Color(primaryColor), new THREE.Color(0x334155));
    gridHelper.position.y = -2.18;
    gridGroup.add(gridHelper);

    // --- 5. OBJECT CREATORS FOR ALL SCENES ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Helper: Canvas Texture Generators for Screens & Earth
    const createEarthTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Ocean base
        ctx.fillStyle = '#030712';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Continents simplified shapes
        ctx.fillStyle = primaryColor;
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = 10;

        // Draw stylized continent blobs
        const continents = [
          [200, 150, 80], [300, 220, 100], [550, 180, 120], [680, 160, 90],
          [750, 300, 110], [250, 340, 70], [820, 200, 60], [450, 350, 50]
        ];
        continents.forEach(([x, y, r]) => {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        });

        // Grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 64) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        }
        for (let j = 0; j < canvas.height; j += 32) {
          ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(canvas.width, j); ctx.stroke();
        }
      }
      return new THREE.CanvasTexture(canvas);
    };

    const createLaptopScreenTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Header bar
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, 30);

        // Dots
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(15, 15, 5, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.arc(30, 15, 5, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(45, 15, 5, 0, Math.PI*2); ctx.fill();

        // Code Lines
        ctx.font = 'bold 12px monospace';
        ctx.fillStyle = primaryColor;
        ctx.fillText('import { ThreeScene } from "@google/ai-studio";', 20, 60);

        ctx.fillStyle = '#a855f7';
        ctx.fillText('function RenderFloating3D() {', 20, 85);

        ctx.fillStyle = '#38bdf8';
        ctx.fillText('  const scene = new Scene({ depthOfField: true });', 20, 110);
        ctx.fillText('  scene.add(new FloatingEarth());', 20, 135);
        ctx.fillText('  scene.add(new CyberRobot());', 20, 160);

        ctx.fillStyle = '#22c55e';
        ctx.fillText('  // 60 FPS WebGL Engine Active', 20, 190);

        ctx.fillStyle = '#f43f5e';
        ctx.fillText('  return <Canvas bloom={true} shadows={true} />;', 20, 220);
        ctx.fillStyle = '#a855f7';
        ctx.fillText('}', 20, 245);

        // Terminal Prompt
        ctx.fillStyle = primaryColor;
        ctx.fillRect(20, 270, 8, 14);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const createPhoneScreenTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Status bar
        ctx.fillStyle = '#f8fafc';
        ctx.font = '10px sans-serif';
        ctx.fillText('09:41', 15, 25);
        ctx.fillText('5G 100%', 190, 25);

        // Card 1
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(15, 45, 226, 90, 16);
        ctx.fill();

        ctx.fillStyle = primaryColor;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('AI STUDIO 3D MOBILE', 30, 75);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px sans-serif';
        ctx.fillText('Touch & Mouse Controlled Orbit', 30, 95);

        // Widget 2
        ctx.fillStyle = 'rgba(124, 58, 237, 0.2)';
        ctx.beginPath();
        ctx.roundRect(15, 150, 105, 120, 16);
        ctx.fill();
        ctx.fillStyle = '#c084fc';
        ctx.fillText('GPU SPEED', 25, 180);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('120 FPS', 25, 215);

        // Widget 3
        ctx.fillStyle = 'rgba(0, 229, 255, 0.2)';
        ctx.beginPath();
        ctx.roundRect(135, 150, 105, 120, 16);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.font = '10px sans-serif';
        ctx.fillText('SHADERS', 145, 180);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PBR 3.0', 145, 215);

        // App Grid Icons
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 4; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? primaryColor : accentColor;
            ctx.beginPath();
            ctx.arc(35 + c * 55, 310 + r * 55, 20, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      return new THREE.CanvasTexture(canvas);
    };

    // --- A) FLOATING EARTH ---
    const earthGroup = new THREE.Group();
    earthGroup.position.set(-2.8, 0.8, 0);

    const earthTexture = createEarthTexture();
    const earthGeom = new THREE.SphereGeometry(1.1, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.4,
      metalness: 0.3,
      bumpScale: 0.05
    });
    const earthMesh = new THREE.Mesh(earthGeom, earthMat);
    earthMesh.castShadow = enableShadows;
    earthGroup.add(earthMesh);

    // Earth Glowing Atmosphere
    const atmoGeom = new THREE.SphereGeometry(1.18, 32, 32);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(primaryColor),
      transparent: true,
      opacity: 0.25,
      side: THREE.BackSide
    });
    const atmoMesh = new THREE.Mesh(atmoGeom, atmoMat);
    earthGroup.add(atmoMesh);

    // Orbiting Satellite
    const satGroup = new THREE.Group();
    const satMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.08, 0.2),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9 })
    );
    satMesh.position.set(1.6, 0, 0);
    satGroup.add(satMesh);
    earthGroup.add(satGroup);

    rootGroup.add(earthGroup);

    // --- B) FLOATING LAPTOP ---
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(2.8, 0.9, -0.5);

    // Base Chassis
    const baseGeom = new THREE.BoxGeometry(2.2, 0.08, 1.5);
    const metallicMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x334155),
      metalness: 0.85,
      roughness: 0.2
    });
    const baseMesh = new THREE.Mesh(baseGeom, metallicMat);
    baseMesh.castShadow = enableShadows;
    laptopGroup.add(baseMesh);

    // Keyboard Keys Grid
    const keyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
    const keysGroup = new THREE.Group();
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 12; c++) {
        const key = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.12), keyMat);
        key.position.set(-0.9 + c * 0.16, 0.05, -0.4 + r * 0.16);
        keysGroup.add(key);
      }
    }
    laptopGroup.add(keysGroup);

    // Screen
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 0.04, -0.72);
    screenGroup.rotation.x = -Math.PI * 0.28; // Opened Lid Angle

    const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.06), metallicMat);
    lidMesh.position.set(0, 0.7, 0);
    lidMesh.castShadow = enableShadows;
    screenGroup.add(lidMesh);

    const screenDisplayGeom = new THREE.PlaneGeometry(2.05, 1.28);
    const screenDisplayMat = new THREE.MeshBasicMaterial({
      map: createLaptopScreenTexture()
    });
    const screenDisplayMesh = new THREE.Mesh(screenDisplayGeom, screenDisplayMat);
    screenDisplayMesh.position.set(0, 0.7, 0.032);
    screenGroup.add(screenDisplayMesh);

    laptopGroup.add(screenGroup);
    rootGroup.add(laptopGroup);

    // --- C) FLOATING SMARTPHONE ---
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(-1.8, -0.8, 1.2);
    phoneGroup.rotation.y = Math.PI * 0.15;
    phoneGroup.rotation.x = -Math.PI * 0.1;

    const phoneBodyGeom = new THREE.BoxGeometry(0.9, 1.8, 0.08);
    const phoneBodyMesh = new THREE.Mesh(phoneBodyGeom, metallicMat);
    phoneBodyMesh.castShadow = enableShadows;
    phoneGroup.add(phoneBodyMesh);

    const phoneScreenGeom = new THREE.PlaneGeometry(0.84, 1.72);
    const phoneScreenMat = new THREE.MeshBasicMaterial({ map: createPhoneScreenTexture() });
    const phoneScreenMesh = new THREE.Mesh(phoneScreenGeom, phoneScreenMat);
    phoneScreenMesh.position.set(0, 0, 0.042);
    phoneGroup.add(phoneScreenMesh);

    rootGroup.add(phoneGroup);

    // --- D) FLOATING ROBOT HEAD & CORE ---
    const robotGroup = new THREE.Group();
    robotGroup.position.set(0, 1.1, -1);

    const robotArmorMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xf8fafc),
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 1.0
    });

    // Robot Helmet Head
    const headGeom = new THREE.SphereGeometry(0.8, 32, 32);
    headGeom.scale(1, 0.9, 0.95);
    const headMesh = new THREE.Mesh(headGeom, robotArmorMat);
    headMesh.castShadow = enableShadows;
    robotGroup.add(headMesh);

    // Visor LED Eyes
    const visorGeom = new THREE.TorusGeometry(0.4, 0.12, 16, 32, Math.PI);
    const visorMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(primaryColor) });
    const visorMesh = new THREE.Mesh(visorGeom, visorMat);
    visorMesh.position.set(0, 0.1, 0.65);
    visorMesh.rotation.x = Math.PI * 0.1;
    robotGroup.add(visorMesh);

    // Neck Piston
    const neckGeom = new THREE.CylinderGeometry(0.25, 0.3, 0.4, 16);
    const neckMesh = new THREE.Mesh(neckGeom, metallicMat);
    neckMesh.position.set(0, -0.7, 0);
    robotGroup.add(neckMesh);

    // Floating Core Reactor Ring
    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.04, 16, 32),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor) })
    );
    coreRing.position.set(0, -1.0, 0);
    coreRing.rotation.x = Math.PI / 2;
    robotGroup.add(coreRing);

    rootGroup.add(robotGroup);

    // --- E) FLOATING HYPERCUBE & NEON RINGS ---
    const cubeGroup = new THREE.Group();
    cubeGroup.position.set(1.8, -0.7, 0.8);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(primaryColor),
      transmission: 0.8,
      roughness: 0.1,
      ior: 1.5,
      transparent: true,
      opacity: 0.85,
      wireframe: false
    });

    const cubeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), glassMat);
    cubeMesh.castShadow = enableShadows;
    cubeGroup.add(cubeMesh);

    // Wireframe Outer Cube
    const wireCube = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 1.2, 1.2),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(accentColor), wireframe: true })
    );
    cubeGroup.add(wireCube);

    // Floating Multi-Axis Neon Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.5, 0.02, 12, 60),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(primaryColor) })
    );
    ring1.rotation.x = Math.PI / 3;
    cubeGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.015, 12, 60),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor) })
    );
    ring2.rotation.y = Math.PI / 4;
    cubeGroup.add(ring2);

    rootGroup.add(cubeGroup);

    // --- F) FLOATING CODE BLOCKS & 3D SPHERES ---
    const codeGroup = new THREE.Group();

    const createCodeCard = (text: string, x: number, y: number, z: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 80;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 4;
        ctx.strokeRect(0, 0, canvas.width, canvas.height);
        ctx.font = 'bold 16px monospace';
        ctx.fillStyle = primaryColor;
        ctx.fillText(text, 20, 48);
      }
      const mat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, opacity: 0.9 });
      const card = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.4), mat);
      card.position.set(x, y, z);
      return card;
    };

    codeGroup.add(createCodeCard('<React.Three />', -3.2, -0.2, 2));
    codeGroup.add(createCodeCard('const ai = true;', 3.2, -0.2, 1.5));
    codeGroup.add(createCodeCard('async/await WebGL', 0, 2.6, -1));

    rootGroup.add(codeGroup);

    // Chrome & Glass Orbiting Spheres
    const sphere1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.95, roughness: 0.05 })
    );
    sphere1.position.set(-1.2, 2.2, 1);
    rootGroup.add(sphere1);

    const sphere2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 32, 32),
      new THREE.MeshPhysicalMaterial({ color: new THREE.Color(accentColor), roughness: 0.1, transmission: 0.7, transparent: true })
    );
    sphere2.position.set(2.2, 2.3, 0.8);
    rootGroup.add(sphere2);

    // --- G) PARTICLES FIELD ---
    const particlesGeom = new THREE.BufferGeometry();
    const posArr = new Float32Array(particleCount * 3);
    const colArr = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(primaryColor);
    const c2 = new THREE.Color(accentColor);

    for (let i = 0; i < particleCount; i++) {
      posArr[i * 3] = (Math.random() - 0.5) * 22;
      posArr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 18;

      const mixed = c1.clone().lerp(c2, Math.random());
      colArr[i * 3] = mixed.r;
      colArr[i * 3 + 1] = mixed.g;
      colArr[i * 3 + 2] = mixed.b;
    }

    particlesGeom.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    particlesGeom.setAttribute('color', new THREE.BufferAttribute(colArr, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particlesGeom, particleMat);
    scene.add(particleSystem);

    // --- 6. MOUSE & DRAG CAMERA CONTROL LISTENERS ---
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;

      if (mouseRef.current.isDragging) {
        const deltaX = e.clientX - mouseRef.current.lastX;
        const deltaY = e.clientY - mouseRef.current.lastY;
        mouseRef.current.rotY += deltaX * 0.005;
        mouseRef.current.rotX += deltaY * 0.005;
        mouseRef.current.lastX = e.clientX;
        mouseRef.current.lastY = e.clientY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      mouseRef.current.isDragging = true;
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
    };

    const handleMouseUp = () => {
      mouseRef.current.isDragging = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // --- 7. ANIMATION LOOP ---
    const clock = new THREE.Clock();

    const animate = () => {
      const reqId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime() * rotationSpeed;

      // Mouse Smooth Interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const mX = mouseRef.current.x;
      const mY = mouseRef.current.y;

      // Camera Orbit & Mouse Inertia Parallax
      camera.position.x = Math.sin(mouseRef.current.rotY + mX * 0.4) * 8.5;
      camera.position.z = Math.cos(mouseRef.current.rotY + mX * 0.4) * 8.5;
      camera.position.y = 2.2 + mY * 1.2 + mouseRef.current.rotX * 2;
      camera.lookAt(0, 0.4, 0);

      // Scene Object Focus Visibility according to activeScene preset
      earthGroup.visible = activeScene === 'all' || activeScene === 'earth';
      laptopGroup.visible = activeScene === 'all' || activeScene === 'laptop';
      phoneGroup.visible = activeScene === 'all' || activeScene === 'phone';
      robotGroup.visible = activeScene === 'all' || activeScene === 'robot';
      cubeGroup.visible = activeScene === 'all' || activeScene === 'hypercube';
      codeGroup.visible = activeScene === 'all' || activeScene === 'codeblocks';

      // Object Animations
      earthMesh.rotation.y = elapsed * 0.3;
      satGroup.rotation.y = elapsed * 0.8;
      satGroup.rotation.x = elapsed * 0.4;

      laptopGroup.position.y = 0.9 + Math.sin(elapsed * 1.5) * 0.12;
      laptopGroup.rotation.y = elapsed * 0.25;

      phoneGroup.position.y = -0.8 + Math.cos(elapsed * 1.8) * 0.12;
      phoneGroup.rotation.y = Math.PI * 0.15 + Math.sin(elapsed * 1.2) * 0.2;

      robotGroup.position.y = 1.1 + Math.sin(elapsed * 2) * 0.08;
      robotGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.25;

      cubeGroup.rotation.x = elapsed * 0.5;
      cubeGroup.rotation.y = elapsed * 0.7;
      ring1.rotation.z = elapsed * 0.6;
      ring2.rotation.x = elapsed * 0.4;

      sphere1.position.y = 2.2 + Math.sin(elapsed * 2.2) * 0.15;
      sphere2.position.y = 2.3 + Math.cos(elapsed * 1.9) * 0.15;

      particleSystem.rotation.y = elapsed * 0.05;

      renderer.render(scene, camera);
    };

    const reqId = requestAnimationFrame(animate);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      resizeObserver.disconnect();
      cancelAnimationFrame(reqId);
      renderer.dispose();
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, [activeScene, primaryColor, accentColor, enableShadows, enableReflection, particleCount, rotationSpeed, hasError]);

  if (hasError) {
    return (
      <div className="relative w-full h-full min-h-[480px] flex flex-col items-center justify-center p-8 text-center bg-slate-950 rounded-3xl text-white">
        <Bot className="w-16 h-16 text-cyan-400 mb-4 animate-bounce" />
        <h3 className="text-xl font-bold">IMMERSIVE 3D SCENE STUDIO</h3>
        <p className="text-xs text-slate-400 font-mono mt-2">GPU Fallback Mode Active</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[480px] sm:min-h-[560px] flex items-center justify-center overflow-hidden rounded-3xl bg-slate-950">
      <div ref={containerRef} className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing" />
    </div>
  );
};
