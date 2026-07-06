import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Box, Sliders, RefreshCw, Copy, Check, Sparkles, Globe, Laptop, Smartphone, Bot, Code2, Disc, Layers, Sun, Eye, ShieldCheck } from 'lucide-react';
import { ThreeCustomizerParams } from '../types';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';
import { Immersive3DStudioCanvas, ScenePreset } from './canvas/Immersive3DStudioCanvas';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';

interface Playground3DProps {
  params: ThreeCustomizerParams;
  onChangeParams: (newParams: ThreeCustomizerParams) => void;
}

export const Playground3D: React.FC<Playground3DProps> = ({ params, onChangeParams }) => {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'immersive' | 'customizer'>('immersive');
  const [activeScene, setActiveScene] = useState<ScenePreset>('all');
  const [enableShadows, setEnableShadows] = useState(true);
  const [enableReflection, setEnableReflection] = useState(true);

  const scenePresets: { id: ScenePreset; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'All Floating World', icon: <Sparkles className="w-4 h-4 text-cyan-400" /> },
    { id: 'earth', label: 'Floating Earth', icon: <Globe className="w-4 h-4 text-blue-400" /> },
    { id: 'laptop', label: 'Floating Laptop', icon: <Laptop className="w-4 h-4 text-slate-300" /> },
    { id: 'phone', label: 'Floating Phone', icon: <Smartphone className="w-4 h-4 text-emerald-400" /> },
    { id: 'robot', label: 'Floating Robot', icon: <Bot className="w-4 h-4 text-purple-400" /> },
    { id: 'hypercube', label: 'Neon Rings & Cube', icon: <Disc className="w-4 h-4 text-pink-400" /> },
    { id: 'codeblocks', label: 'Code Matrix & Spheres', icon: <Code2 className="w-4 h-4 text-amber-400" /> }
  ];

  const geometryOptions: { id: ThreeCustomizerParams['geometry']; label: string }[] = [
    { id: 'icosahedron', label: 'Quantum Crystal' },
    { id: 'torusKnot', label: 'Cyber Torus Knot' },
    { id: 'sphere', label: 'Orbital Sphere' },
    { id: 'torus', label: 'Halo Ring' },
    { id: 'box', label: 'SpaceX Cube' }
  ];

  const colorPresets = [
    { primary: '#00E5FF', accent: '#7C3AED', label: 'Electric Cyber' },
    { primary: '#00FFB3', accent: '#00C6FF', label: 'Solar Emerald' },
    { primary: '#7C3AED', accent: '#00E5FF', label: 'Plasma Neon' },
    { primary: '#FF2E93', accent: '#00E5FF', label: 'Cyberpunk Red' },
    { primary: '#4F46E5', accent: '#00FFB3', label: 'Deep Indigo' }
  ];

  const handleCopyPreset = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(JSON.stringify(params, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    soundFx.playClick();
    onChangeParams({
      geometry: 'icosahedron',
      wireframe: false,
      roughness: 0.25,
      metalness: 0.1,
      particleCount: 1200,
      rotationSpeed: 1,
      primaryColor: '#00E5FF',
      accentColor: '#7C3AED',
      glowIntensity: 1.2
    });
  };

  return (
    <section id="playground" className="py-28 px-4 sm:px-8 bg-slate-50/50 relative border-t border-slate-200 overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-cyan-100/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-purple-100/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm"
            >
              <Box className="w-3.5 h-3.5 animate-spin-slow text-cyan-500" />
              <span>IMMERSIVE 3D SCENE & SHADER STUDIO</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="IMMERSIVE 3D SCENES & LAB" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl">
              Explore floating Earth, Laptop, Phone, Robot, Code Blocks, Neon Rings, and 3D Spheres with mouse camera orbit, depth of field, bloom, soft lighting, realistic shadows, floor reflections, and studio HDRI lighting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Switcher */}
            <div className="p-1 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-1">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setViewMode('immersive');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'immersive'
                    ? 'bg-slate-950 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>3D SCENE STUDIO</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setViewMode('customizer');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'customizer'
                    ? 'bg-slate-950 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>SHADER LAB</span>
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyPreset}
              className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs font-bold font-mono flex items-center gap-1.5 shadow-sm hover:bg-slate-100 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-cyan-500" />}
              <span>{copied ? 'COPIED!' : 'EXPORT JSON'}</span>
            </motion.button>
          </div>
        </div>

        {/* Mode A: Immersive 3D Scenes Studio */}
        {viewMode === 'immersive' && (
          <div className="space-y-6">
            
            {/* Scene Selection Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                {scenePresets.map((sp) => (
                  <motion.button
                    key={sp.id}
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      soundFx.playClick();
                      setActiveScene(sp.id);
                    }}
                    onMouseEnter={() => soundFx.playHover()}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                      activeScene === sp.id
                        ? 'bg-slate-950 text-white shadow-md'
                        : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sp.icon}
                    <span>{sp.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setEnableShadows(!enableShadows);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    enableShadows ? 'bg-cyan-50 text-cyan-700 border-cyan-300' : 'bg-slate-50 text-slate-500 border-slate-200'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>SHADOWS: {enableShadows ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  onClick={() => {
                    soundFx.playClick();
                    setEnableReflection(!enableReflection);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    enableReflection ? 'bg-purple-50 text-purple-700 border-purple-300' : 'bg-slate-50 text-slate-500 border-slate-200'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>FLOOR REFLECTION: {enableReflection ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>

            {/* Immersive 3D Stage Viewport */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 p-2">
              <Immersive3DStudioCanvas
                activeScene={activeScene}
                primaryColor={params.primaryColor}
                accentColor={params.accentColor}
                enableShadows={enableShadows}
                enableReflection={enableReflection}
                particleCount={params.particleCount}
                rotationSpeed={params.rotationSpeed}
              />

              {/* Overlay Badges */}
              <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-slate-900/90 backdrop-blur-md border border-slate-800 text-xs font-mono font-bold text-white shadow-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                <span>ACTIVE SCENE: {activeScene.toUpperCase()} // HDRI PBR LIGHTING</span>
              </div>

              <div className="absolute bottom-6 right-6 px-4 py-2 rounded-full bg-slate-900/90 backdrop-blur-md border border-slate-800 text-xs font-mono font-medium text-slate-300 shadow-lg hidden sm:flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>DRAG TO ROTATE CAMERA • DEPTH OF FIELD ACTIVE</span>
              </div>
            </div>

          </div>
        )}

        {/* Mode B: Shader Lab Customizer */}
        {viewMode === 'customizer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Controls Panel */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6"
            >
              {/* Geometry Selection */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-slate-800 uppercase flex items-center gap-2">
                  <Box className="w-4 h-4 text-cyan-500" />
                  Select 3D Mesh Geometry
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {geometryOptions.map((opt) => (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      key={opt.id}
                      onClick={() => {
                        soundFx.playClick();
                        onChangeParams({ ...params, geometry: opt.id });
                      }}
                      onMouseEnter={() => soundFx.playHover()}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        params.geometry === opt.id
                          ? 'bg-slate-950 text-white shadow-md'
                          : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Color Presets */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-slate-800 uppercase flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-500 animate-spin-slow" />
                  Color Palette & Glow Spectrum
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {colorPresets.map((preset, idx) => (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      key={idx}
                      onClick={() => {
                        soundFx.playClick();
                        onChangeParams({
                          ...params,
                          primaryColor: preset.primary,
                          accentColor: preset.accent
                        });
                      }}
                      onMouseEnter={() => soundFx.playHover()}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-cyan-400 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: preset.primary }} />
                      <span className="text-[11px] font-bold text-slate-800 truncate">{preset.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Wireframe Toggle */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-900">
                  Render Wireframe Overlay
                  <span className="block text-[11px] font-mono text-slate-400">PBR vs Wire Mesh</span>
                </div>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    onChangeParams({ ...params, wireframe: !params.wireframe });
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    params.wireframe ? 'bg-cyan-500' : 'bg-slate-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5 transition-transform ${
                    params.wireframe ? 'left-6.5' : 'left-0.5'
                  }`} />
                </button>
              </div>

              {/* Sliders */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono font-bold text-slate-700">
                    <span>PARTICLE COUNT</span>
                    <span>{params.particleCount}</span>
                  </div>
                  <input
                    type="range"
                    min="300"
                    max="2500"
                    step="100"
                    value={params.particleCount}
                    onChange={(e) => onChangeParams({ ...params, particleCount: Number(e.target.value) })}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono font-bold text-slate-700">
                    <span>ROTATION VELOCITY</span>
                    <span>{params.rotationSpeed.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.1"
                    value={params.rotationSpeed}
                    onChange={(e) => onChangeParams({ ...params, rotationSpeed: Number(e.target.value) })}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>

            </motion.div>

            {/* Live WebGL Viewport */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-4 shadow-2xl h-[450px] sm:h-[520px] relative overflow-hidden"
            >
              <Hero3DCanvas params={params} />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[11px] font-mono font-bold text-white shadow-md">
                LIVE SHADER OUTPUT // {params.geometry.toUpperCase()}
              </div>
            </motion.div>

          </div>
        )}

      </div>
    </section>
  );
};
