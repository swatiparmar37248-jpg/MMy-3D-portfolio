import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ThreeCustomizerParams } from '../../types';
import { Bot, Sparkles, Cpu } from 'lucide-react';

interface Hero3DCanvasProps {
  params: ThreeCustomizerParams;
  onFpsUpdate?: (fps: number) => void;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ params, onFpsUpdate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasError) return;

    // --- SCENE & CAMERA SETUP ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 7.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false
      });
    } catch (e) {
      console.warn('Hero3DCanvas WebGL creation failed:', e);
      setHasError(true);
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.shadowMap.enabled = true;

    const domElement = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn('Hero3DCanvas WebGL context lost');
      setHasError(true);
    };
    domElement.addEventListener('webglcontextlost', handleContextLost, false);

    container.appendChild(domElement);

    // --- 1. ANIMATED GRADIENT MESH BACKGROUND ---
    const bgWidth = 32;
    const bgHeight = 22;
    const bgSegsX = 48;
    const bgSegsY = 32;
    const bgGeom = new THREE.PlaneGeometry(bgWidth, bgHeight, bgSegsX, bgSegsY);
    const bgPosAttr = bgGeom.attributes.position as THREE.BufferAttribute;
    const bgOriginalPositions = bgPosAttr.array.slice() as Float32Array;

    const bgMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(params.primaryColor),
      wireframe: true,
      transparent: true,
      opacity: 0.18,
      roughness: 0.3,
      metalness: 0.2
    });

    const bgMesh = new THREE.Mesh(bgGeom, bgMat);
    bgMesh.position.set(0, 0, -6);
    scene.add(bgMesh);

    // Secondary soft background glow mesh
    const bgSolidGeom = new THREE.PlaneGeometry(bgWidth, bgHeight);
    const bgSolidMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#0A0F1D'),
      transparent: true,
      opacity: 0.05
    });
    const bgSolidMesh = new THREE.Mesh(bgSolidGeom, bgSolidMat);
    bgSolidMesh.position.set(0, 0, -6.1);
    scene.add(bgSolidMesh);

    // --- 2. FLOATING 3D SHAPES ---
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    // Main Customizer Geometry
    const createCustomGeom = (type: string) => {
      switch (type) {
        case 'icosahedron':
          return new THREE.IcosahedronGeometry(0.9, 2);
        case 'torusKnot':
          return new THREE.TorusKnotGeometry(0.7, 0.22, 100, 16);
        case 'sphere':
          return new THREE.SphereGeometry(0.85, 32, 32);
        case 'box':
          return new THREE.BoxGeometry(1.2, 1.2, 1.2);
        case 'torus':
          return new THREE.TorusGeometry(0.9, 0.25, 20, 50);
        default:
          return new THREE.IcosahedronGeometry(0.9, 2);
      }
    };

    const floatShapeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(params.primaryColor),
      metalness: params.metalness,
      roughness: params.roughness,
      transmission: 0.65,
      opacity: 0.9,
      transparent: true,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: params.wireframe
    });

    const floatMesh1 = new THREE.Mesh(createCustomGeom(params.geometry), floatShapeMat);
    floatMesh1.position.set(-2.8, 1.8, -1.2);
    shapesGroup.add(floatMesh1);

    const floatMesh2 = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.55, 0.18, 80, 16),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(params.accentColor),
        metalness: 0.3,
        roughness: 0.2,
        transmission: 0.5,
        transparent: true,
        opacity: 0.85
      })
    );
    floatMesh2.position.set(2.8, -1.8, -1.5);
    shapesGroup.add(floatMesh2);

    const floatMesh3 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.5, 1),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(params.primaryColor),
        roughness: 0.1,
        metalness: 0.9,
        wireframe: true
      })
    );
    floatMesh3.position.set(-2.6, -1.7, -1);
    shapesGroup.add(floatMesh3);

    // Orbiting Cyber Rings
    const ringGroup = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(params.primaryColor),
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.015, 8, 90), ringMat);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.012, 8, 90),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(params.accentColor),
        wireframe: true,
        transparent: true,
        opacity: 0.2
      })
    );
    ring2.rotation.y = Math.PI / 4;
    ringGroup.add(ring2);

    shapesGroup.add(ringGroup);

    // --- 3. FLOATING 3D PARTICLES ---
    const count = params.particleCount || 1200;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const color1 = new THREE.Color(params.primaryColor);
    const color2 = new THREE.Color(params.accentColor);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const mixedColor = color1.clone().lerp(color2, Math.random());
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeom, particleMat);
    scene.add(particleSystem);

    // --- 4. REALISTIC ANIMATED 3D AVATAR ---
    const avatarGroup = new THREE.Group();
    // Position slightly offset right on wide screens
    avatarGroup.position.set(0.6, -0.2, 0);
    scene.add(avatarGroup);

    // Materials for Avatar
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E2E8F0'),
      roughness: 0.35,
      metalness: 0.1,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2
    });

    const clothesMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0F172A'),
      roughness: 0.5,
      metalness: 0.2,
      clearcoat: 0.1
    });

    const accentCyberMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(params.primaryColor),
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });

    const hairMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1E293B'),
      roughness: 0.2,
      metalness: 0.3,
      clearcoat: 0.8
    });

    // Torso / Clothes (Chest & Shoulders)
    const torsoGroup = new THREE.Group();

    const chestGeom = new THREE.BoxGeometry(1.6, 1.7, 0.95, 8, 8, 8);
    const chestMesh = new THREE.Mesh(chestGeom, clothesMat);
    chestMesh.position.set(0, -1.3, 0);
    torsoGroup.add(chestMesh);

    // Hoodie / Jacket Collar Accent
    const collarGeom = new THREE.TorusGeometry(0.48, 0.08, 16, 32);
    const collarMesh = new THREE.Mesh(collarGeom, new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.primaryColor),
      roughness: 0.2,
      metalness: 0.8
    }));
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.set(0, -0.4, 0.05);
    torsoGroup.add(collarMesh);

    avatarGroup.add(torsoGroup);

    // Neck
    const neckGeom = new THREE.CylinderGeometry(0.3, 0.36, 0.5, 32);
    const neckMesh = new THREE.Mesh(neckGeom, skinMat);
    neckMesh.position.set(0, -0.2, 0);
    avatarGroup.add(neckMesh);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.35, 0);

    // Main Head Skull
    const headGeom = new THREE.SphereGeometry(0.82, 32, 32);
    headGeom.scale(0.92, 1.12, 0.95);
    const headMesh = new THREE.Mesh(headGeom, skinMat);
    headGroup.add(headMesh);

    // Ears
    const earGeom = new THREE.SphereGeometry(0.16, 16, 16);
    earGeom.scale(0.5, 1, 1);
    const leftEar = new THREE.Mesh(earGeom, skinMat);
    leftEar.position.set(-0.78, 0, -0.05);
    const rightEar = leftEar.clone();
    rightEar.position.set(0.78, 0, -0.05);
    headGroup.add(leftEar);
    headGroup.add(rightEar);

    // Cyber Headphones / Ear Cups
    const phoneMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#020617'),
      metalness: 0.9,
      roughness: 0.1
    });
    const cupGeom = new THREE.CylinderGeometry(0.24, 0.24, 0.12, 24);
    cupGeom.rotateZ(Math.PI / 2);

    const leftCup = new THREE.Mesh(cupGeom, phoneMat);
    leftCup.position.set(-0.84, 0.02, -0.02);
    const rightCup = leftCup.clone();
    rightCup.position.set(0.84, 0.02, -0.02);

    // Glowing cyan ear light rings
    const cupRingGeom = new THREE.TorusGeometry(0.2, 0.02, 12, 24);
    cupRingGeom.rotateY(Math.PI / 2);
    const cupRingMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(params.primaryColor) });
    const leftCupRing = new THREE.Mesh(cupRingGeom, cupRingMat);
    leftCupRing.position.set(-0.9, 0.02, -0.02);
    const rightCupRing = leftCupRing.clone();
    rightCupRing.position.set(0.9, 0.02, -0.02);

    headGroup.add(leftCup);
    headGroup.add(rightCup);
    headGroup.add(leftCupRing);
    headGroup.add(rightCupRing);

    // Headband
    const bandGeom = new THREE.TorusGeometry(0.84, 0.04, 12, 32, Math.PI);
    const headband = new THREE.Mesh(bandGeom, phoneMat);
    headband.position.set(0, 0.1, -0.02);
    headGroup.add(headband);

    // --- EYES & EYE BLINKING ANIMATION ---
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(0, 0.08, 0.68);

    const scleraGeom = new THREE.SphereGeometry(0.12, 24, 24);
    const scleraMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 });

    const irisGeom = new THREE.CircleGeometry(0.065, 24);
    const irisMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(params.primaryColor) });

    const pupilGeom = new THREE.CircleGeometry(0.03, 24);
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x000000 });

    // Left Eye
    const leftEye = new THREE.Mesh(scleraGeom, scleraMat);
    leftEye.position.set(-0.25, 0, 0);

    const leftIris = new THREE.Mesh(irisGeom, irisMat);
    leftIris.position.set(0, 0, 0.118);
    const leftPupil = new THREE.Mesh(pupilGeom, pupilMat);
    leftPupil.position.set(0, 0, 0.12);
    leftEye.add(leftIris);
    leftEye.add(leftPupil);

    // Right Eye
    const rightEye = new THREE.Mesh(scleraGeom, scleraMat);
    rightEye.position.set(0.25, 0, 0);

    const rightIris = new THREE.Mesh(irisGeom, irisMat);
    rightIris.position.set(0, 0, 0.118);
    const rightPupil = new THREE.Mesh(pupilGeom, pupilMat);
    rightPupil.position.set(0, 0, 0.12);
    rightEye.add(rightIris);
    rightEye.add(rightPupil);

    eyeGroup.add(leftEye);
    eyeGroup.add(rightEye);

    // Eyelids for Blinking
    const eyelidGeom = new THREE.SphereGeometry(0.13, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const eyelidMat = skinMat;

    const leftEyelid = new THREE.Mesh(eyelidGeom, eyelidMat);
    leftEyelid.position.set(-0.25, 0, 0);
    leftEyelid.rotation.x = 0; // 0 = open, Math.PI * 0.5 = closed

    const rightEyelid = new THREE.Mesh(eyelidGeom, eyelidMat);
    rightEyelid.position.set(0.25, 0, 0);
    rightEyelid.rotation.x = 0;

    eyeGroup.add(leftEyelid);
    eyeGroup.add(rightEyelid);

    headGroup.add(eyeGroup);

    // Eyebrows
    const browGeom = new THREE.BoxGeometry(0.22, 0.035, 0.02);
    const browMat = hairMat;
    const leftBrow = new THREE.Mesh(browGeom, browMat);
    leftBrow.position.set(-0.25, 0.24, 0.72);
    leftBrow.rotation.z = 0.08;

    const rightBrow = new THREE.Mesh(browGeom, browMat);
    rightBrow.position.set(0.25, 0.24, 0.72);
    rightBrow.rotation.z = -0.08;

    headGroup.add(leftBrow);
    headGroup.add(rightBrow);

    // Nose Ridge
    const noseGeom = new THREE.ConeGeometry(0.08, 0.22, 16);
    const noseMesh = new THREE.Mesh(noseGeom, skinMat);
    noseMesh.position.set(0, -0.06, 0.76);
    noseMesh.rotation.x = -0.2;
    headGroup.add(noseMesh);

    // Mouth / Lips
    const mouthGeom = new THREE.TorusGeometry(0.1, 0.018, 12, 24, Math.PI);
    const mouthMesh = new THREE.Mesh(
      mouthGeom,
      new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.5 })
    );
    mouthMesh.position.set(0, -0.28, 0.72);
    mouthMesh.rotation.x = Math.PI;
    headGroup.add(mouthMesh);

    // --- HAIR MESH ---
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, 0.48, 0);

    // Base Hair Volume
    const hairBaseGeom = new THREE.SphereGeometry(0.85, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.6);
    const hairBase = new THREE.Mesh(hairBaseGeom, hairMat);
    hairGroup.add(hairBase);

    // Stylized Hair Spikes / Strands
    const strandCount = 18;
    for (let i = 0; i < strandCount; i++) {
      const strandGeom = new THREE.ConeGeometry(0.12, 0.45, 8);
      const strand = new THREE.Mesh(strandGeom, hairMat);

      const angle = (i / strandCount) * Math.PI * 1.4 - Math.PI * 0.7;
      strand.position.set(Math.sin(angle) * 0.7, 0.35 + Math.cos(angle * 2) * 0.1, Math.cos(angle) * 0.4);
      strand.rotation.z = -angle * 0.5;
      strand.rotation.x = -0.3;
      hairGroup.add(strand);
    }

    headGroup.add(hairGroup);

    // Subtle Cyber Mask Wireframe Overlay on Face
    const faceMaskGeom = new THREE.SphereGeometry(0.83, 16, 16);
    const faceMask = new THREE.Mesh(faceMaskGeom, accentCyberMat);
    faceMask.scale.set(0.93, 1.13, 0.96);
    headGroup.add(faceMask);

    avatarGroup.add(headGroup);

    // --- 5. LIGHTING SETUP & CURSOR-DRIVEN POINT LIGHT ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(2, 6, 6);
    scene.add(dirLight);

    // Interactive Cursor Spotlight / PointLight
    const cursorLight = new THREE.PointLight(new THREE.Color(params.primaryColor), 5, 25);
    cursorLight.position.set(0, 0, 4);
    scene.add(cursorLight);

    const secondaryLight = new THREE.PointLight(new THREE.Color(params.accentColor), 3.5, 20);
    secondaryLight.position.set(-4, -3, 2);
    scene.add(secondaryLight);

    // --- MOUSE LISTENERS ---
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- EYE BLINKING STATE LOGIC ---
    let blinkTimer = 0;
    let nextBlinkTime = 120; // frames until next blink
    let isBlinking = false;
    let blinkProgress = 0;

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let lastFpsTime = performance.now();
    let frameCount = 0;

    const animate = () => {
      const reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const mX = mouseRef.current.x;
      const mY = mouseRef.current.y;

      // A) Update Light Position according to Cursor
      cursorLight.position.x = mX * 7;
      cursorLight.position.y = mY * 5;

      // B) Update Animated Gradient Background Mesh Vertices
      for (let i = 0; i < bgPosAttr.count; i++) {
        const vx = bgOriginalPositions[i * 3];
        const vy = bgOriginalPositions[i * 3 + 1];

        // Wave formula
        const wave =
          Math.sin(vx * 0.4 + elapsedTime * 1.5) * 0.35 +
          Math.cos(vy * 0.4 + elapsedTime * 1.2) * 0.35;

        // Mouse warp effect on background plane
        const distToMouse = Math.hypot(vx - mX * 8, vy - mY * 5);
        const mouseDistortion = Math.max(0, 1.2 - distToMouse * 0.25) * 0.6;

        bgPosAttr.setZ(i, wave + mouseDistortion);
      }
      bgPosAttr.needsUpdate = true;

      // C) Floating 3D Shapes & Rings Animation
      floatMesh1.rotation.x = elapsedTime * 0.4;
      floatMesh1.rotation.y = elapsedTime * 0.6;
      floatMesh1.position.y = 1.8 + Math.sin(elapsedTime * 1.8) * 0.15;

      floatMesh2.rotation.y = -elapsedTime * 0.5;
      floatMesh2.rotation.z = elapsedTime * 0.3;
      floatMesh2.position.y = -1.8 + Math.cos(elapsedTime * 1.5) * 0.15;

      floatMesh3.rotation.x = elapsedTime * 0.8;

      ringGroup.rotation.z = elapsedTime * 0.2;
      ringGroup.rotation.x = Math.PI / 3 + mY * 0.2;

      shapesGroup.rotation.y = mX * 0.2;

      // D) Particles Motion
      particleSystem.rotation.y = elapsedTime * 0.03 + mX * 0.1;
      particleSystem.rotation.x = mY * 0.08;

      // E) Avatar Slowly Breathing & Head Tracking Cursor
      // Breathing vertical & chest scale motion
      const breath = Math.sin(elapsedTime * 1.8) * 0.04;
      avatarGroup.position.y = -0.2 + breath;
      torsoGroup.scale.set(1 + breath * 0.2, 1 + breath * 0.3, 1 + breath * 0.2);

      // Head turn look-at cursor
      headGroup.rotation.y = mX * 0.55;
      headGroup.rotation.x = -mY * 0.4;
      headGroup.rotation.z = mX * -0.1;

      // Eye pupils micro movement following cursor
      leftPupil.position.x = mX * 0.02;
      leftPupil.position.y = mY * 0.02;
      rightPupil.position.x = mX * 0.02;
      rightPupil.position.y = mY * 0.02;

      // Hair strand wind sway
      hairGroup.rotation.z = Math.sin(elapsedTime * 2.5) * 0.03;
      hairGroup.rotation.x = Math.cos(elapsedTime * 2) * 0.02;

      // F) Eye Blinking Logic
      blinkTimer++;
      if (!isBlinking && blinkTimer >= nextBlinkTime) {
        isBlinking = true;
        blinkProgress = 0;
      }

      if (isBlinking) {
        blinkProgress += 0.12;
        if (blinkProgress <= Math.PI) {
          const lidAngle = Math.sin(blinkProgress) * (Math.PI * 0.48);
          leftEyelid.rotation.x = lidAngle;
          rightEyelid.rotation.x = lidAngle;
        } else {
          isBlinking = false;
          blinkTimer = 0;
          nextBlinkTime = 120 + Math.floor(Math.random() * 180); // blink every 2 - 5 seconds
          leftEyelid.rotation.x = 0;
          rightEyelid.rotation.x = 0;
        }
      }

      // Render Scene
      renderer.render(scene, camera);

      // FPS updates
      frameCount++;
      const now = performance.now();
      if (now - lastFpsTime >= 1000) {
        if (onFpsUpdate) onFpsUpdate(Math.round((frameCount * 1000) / (now - lastFpsTime)));
        frameCount = 0;
        lastFpsTime = now;
      }
    };

    const reqId = requestAnimationFrame(animate);

    // --- RESIZE OBSERVER ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      // On small screens, center the avatar
      if (width < 768) {
        avatarGroup.position.x = 0;
        avatarGroup.scale.set(0.85, 0.85, 0.85);
      } else {
        avatarGroup.position.x = 0.6;
        avatarGroup.scale.set(1, 1, 1);
      }
    };

    handleResize();
    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // --- CLEANUP ---
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(reqId);
      domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.dispose();
      bgGeom.dispose();
      bgMat.dispose();
      floatShapeMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      skinMat.dispose();
      clothesMat.dispose();
      hairMat.dispose();
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, [params.geometry, hasError]);

  if (hasError) {
    return (
      <div className="relative w-full h-full min-h-[500px] sm:min-h-[600px] flex flex-col items-center justify-center p-8 text-center bg-slate-950 rounded-2xl overflow-hidden">
        {/* Animated Cyber Backlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.15)_0,transparent_70%)] animate-pulse" />
        
        {/* Animated 3D Avatar Fallback Illustration */}
        <div className="relative z-10 space-y-6">
          <div className="relative w-36 h-36 mx-auto rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-1 shadow-[0_0_50px_rgba(0,229,255,0.5)]">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <Bot className="w-20 h-20 text-cyan-400 animate-bounce" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-black text-white tracking-tight flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              ABHAY KUSHWAHA - REALTIME AVATAR
            </h3>
            <p className="text-xs font-mono text-slate-400 max-w-sm mx-auto">
              FULL STACK DEVELOPER • UI DESIGNER • AI CREATOR
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>GPU FALLBACK MODE ACTIVE</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[500px] sm:min-h-[600px] flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing" />
    </div>
  );
};
