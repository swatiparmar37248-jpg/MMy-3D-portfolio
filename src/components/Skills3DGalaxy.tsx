import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Sparkles, Search, Code2, Cpu, Box, Zap, Layers } from 'lucide-react';
import { SKILL_NODES } from '../data/portfolioData';
import { SkillNode } from '../types';
import { soundFx } from '../utils/sound';

export const Skills3DGalaxy: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[0]);
  const [hasError, setHasError] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const activeSkillRef = useRef<SkillNode>(activeSkill);
  activeSkillRef.current = activeSkill;

  const categories = ['ALL', 'Frontend & 3D', 'AI & Shaders', 'Backend & Cloud', 'Design & Architecture'];

  const filteredSkills = SKILL_NODES.filter(skill => {
    const matchesCat = selectedCategory === 'ALL' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Three.js 3D Tag Sphere Scene
  useEffect(() => {
    const container = canvasRef.current;
    if (!container || hasError) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 8;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false
      });
    } catch (e) {
      console.warn('Skills3DGalaxy WebGL creation failed:', e);
      setHasError(true);
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const domEl = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn('Skills3DGalaxy WebGL context lost');
      setHasError(true);
    };
    domEl.addEventListener('webglcontextlost', handleContextLost, false);

    container.appendChild(domEl);

    const galaxyGroup = new THREE.Group();
    scene.add(galaxyGroup);

    // Orbiting particles background
    const pCount = 600;
    const pGeom = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.035, color: 0x00e5ff, transparent: true, opacity: 0.6 });
    const pPoints = new THREE.Points(pGeom, pMat);
    scene.add(pPoints);

    // Skill 3D Mesh Nodes
    const radius = 3.2;
    const nodeMeshes: { mesh: THREE.Mesh; skill: SkillNode; initPos: THREE.Vector3 }[] = [];

    SKILL_NODES.forEach((skill, idx) => {
      const phi = Math.acos(-1 + (2 * idx) / SKILL_NODES.length);
      const theta = Math.sqrt(SKILL_NODES.length * Math.PI) * phi;

      const pos = new THREE.Vector3(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );

      const geom = new THREE.IcosahedronGeometry(0.28, 1);
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(skill.color),
        metalness: 0.3,
        roughness: 0.2,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.95
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(pos);
      galaxyGroup.add(mesh);

      // Connecting line from center
      const lineMat = new THREE.LineBasicMaterial({ color: new THREE.Color(skill.color), transparent: true, opacity: 0.2 });
      const lineGeom = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), pos]);
      const line = new THREE.Line(lineGeom, lineMat);
      galaxyGroup.add(line);

      nodeMeshes.push({ mesh, skill, initPos: pos });
    });

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const light1 = new THREE.PointLight(0x00e5ff, 4, 15);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x7c3aed, 3, 15);
    light2.position.set(-5, -5, 5);
    scene.add(light2);

    // Mouse Interaction for Drag Orbit
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      galaxyGroup.rotation.y += deltaX * 0.005;
      galaxyGroup.rotation.x += deltaY * 0.005;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);

      if (!isDragging) {
        galaxyGroup.rotation.y += 0.0025;
      }

      // Highlight active skill node
      nodeMeshes.forEach(({ mesh, skill }) => {
        if (activeSkillRef.current && activeSkillRef.current.id === skill.id) {
          mesh.scale.set(1.4, 1.4, 1.4);
        } else {
          mesh.scale.set(1.0, 1.0, 1.0);
        }
      });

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
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      ro.disconnect();
      renderer.dispose();
      pGeom.dispose();
      pMat.dispose();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, [hasError]);

  return (
    <section id="skills" className="py-28 px-4 sm:px-8 bg-slate-50/50 relative border-t border-slate-200/80">
      
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>3D SKILL MATRIX & CONSTELLATION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              INTERACTIVE 3D SKILL GALAXY
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-xl">
              Drag the 3D orbital canvas to explore skills or select nodes to inspect architectural proficiency levels.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. Three.js)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-cyan-400 shadow-sm"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFx.playClick();
                setSelectedCategory(cat);
              }}
              onMouseEnter={() => soundFx.playHover()}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-950 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid: 3D WebGL Canvas + Skill Cards Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* 3D Orbit Canvas / Fallback Matrix */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-4 shadow-[0_10px_40px_rgba(0,0,0,0.04)] relative h-[420px] sm:h-[480px]">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-100/90 backdrop-blur-md border border-slate-200 text-[11px] font-mono font-bold text-slate-700 shadow-sm">
              {hasError ? 'SKILL MATRIX (2D MODE)' : 'DRAG TO ROTATE 3D SPHERE'}
            </div>
            {hasError ? (
              <div className="w-full h-full rounded-2xl p-6 bg-slate-950 flex flex-wrap content-center gap-3 overflow-y-auto">
                {SKILL_NODES.map((skill) => (
                  <button
                    key={skill.id}
                    onClick={() => {
                      soundFx.playClick();
                      setActiveSkill(skill);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      activeSkill.id === skill.id
                        ? 'bg-gradient-to-r from-cyan-400 to-indigo-600 text-white shadow-lg scale-105'
                        : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: skill.color }} />
                    <span>{skill.name}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/60" />
            )}
          </div>

          {/* Active Skill Inspector Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase"
                  style={{ backgroundColor: `${activeSkill.color}20`, color: activeSkill.color }}
                >
                  {activeSkill.category}
                </span>
                <span className="text-2xl font-black text-slate-900">{activeSkill.proficiency}%</span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-950 mb-2">{activeSkill.name}</h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  {activeSkill.description}
                </p>
              </div>

              {/* Proficiency Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono font-bold text-slate-500">
                  <span>MASTERY METRIC</span>
                  <span>{activeSkill.proficiency} / 100</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200">
                  <motion.div
                    key={activeSkill.id}
                    initial={{ width: 0 }}
                    animate={{ width: `${activeSkill.proficiency}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* List of Filtered Skills to Quick Pick */}
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 bg-white/60 rounded-2xl border border-slate-200">
              {filteredSkills.map((skill) => (
                <button
                  key={skill.id}
                  onClick={() => {
                    soundFx.playClick();
                    setActiveSkill(skill);
                  }}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeSkill.id === skill.id
                      ? 'bg-gradient-to-r from-cyan-400 to-indigo-600 text-white shadow-md'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: skill.color }}></span>
                  <span>{skill.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
