import { ChevronDown, ChevronUp, Layers, Package, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { BOARD_GRADES, BoardGrade } from '../data/companyData';
import { buildBoardAssembly, BuiltBoardAssembly, VisualizerMode } from '../three/boardModels';
import { createContactShadowTexture } from '../three/boardTextures';

export type CameraPresetKey = 'isometric' | 'cross-section' | 'edge' | 'top';

const CAMERA_PRESETS: Record<
  CameraPresetKey,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  isometric: {
    label: 'Isometric',
    pos: [3.6, 2.35, 3.85],
    target: [0, 0.35, 0],
  },
  'cross-section': {
    label: 'Cross-Section',
    pos: [0.2, 0.95, 4.4],
    target: [0, 0.35, 0],
  },
  edge: {
    label: 'Edge Profile',
    pos: [4.2, 0.65, 1.35],
    target: [0, 0.3, 0],
  },
  top: {
    label: 'Top View',
    pos: [0.01, 4.8, 0.5],
    target: [0, 0.25, 0],
  },
};

// Pre-allocated math helpers outside render loop (zero GC)
const _goalPos = new THREE.Vector3();
const _goalTarget = new THREE.Vector3();

interface BoardVisualizer3DProps {
  selectedGradeId: string;
  onSelectGrade: (gradeId: string) => void;
  onRequestSampleQuote: (gradeName: string, thicknessMm: number) => void;
}

export function BoardVisualizer3D({
  selectedGradeId,
  onSelectGrade,
  onRequestSampleQuote,
}: BoardVisualizer3DProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<VisualizerMode>('sheet');
  const [explode, setExplode] = useState(0.45);
  const [thicknessMm, setThicknessMm] = useState(2.2);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetKey>('isometric');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const selectedGrade: BoardGrade =
    BOARD_GRADES.find((g) => g.id === selectedGradeId) ?? BOARD_GRADES[0];

  // Mutable refs read by the long-lived Three.js scene without tearing down WebGL
  const stateRef = useRef({
    explode: 0.45,
    thicknessMm: 2.2,
    animatingPreset: false,
    presetPos: [...CAMERA_PRESETS.isometric.pos] as [number, number, number],
    presetTarget: [...CAMERA_PRESETS.isometric.target] as [number, number, number],
  });

  const sceneApiRef = useRef<{
    requestRender: () => void;
    rebuildModel: (grade: BoardGrade, nextMode: VisualizerMode) => void;
  } | null>(null);

  // Keep refs synced and wake on-demand renderer
  useEffect(() => {
    stateRef.current.explode = explode;
    stateRef.current.thicknessMm = thicknessMm;
    sceneApiRef.current?.requestRender();
  }, [explode, thicknessMm]);

  useEffect(() => {
    sceneApiRef.current?.rebuildModel(selectedGrade, mode);
  }, [selectedGrade, mode]);

  const handleSelectCameraPreset = (preset: CameraPresetKey) => {
    setCameraPreset(preset);
    const config = CAMERA_PRESETS[preset];
    stateRef.current.presetPos = [...config.pos];
    stateRef.current.presetTarget = [...config.target];
    stateRef.current.animatingPreset = true;
    sceneApiRef.current?.requestRender();
  };

  const handleResetView = () => {
    setExplode(0.45);
    setThicknessMm(selectedGrade.defaultThicknessMm);
    handleSelectCameraPreset('isometric');
  };

  // Update default caliper when grade changes
  useEffect(() => {
    setThicknessMm(selectedGrade.defaultThicknessMm);
    if (selectedGrade.layers.isCoaster) {
      setMode('coaster');
    } else if (mode === 'coaster') {
      setMode('sheet');
    }
  }, [selectedGrade.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Software WebGL probe (cost-only; same scene content on all devices)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 580;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0e1813;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.isometric.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.isometric.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = 0.12;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.update();

    // Cancel scripted preset animation when user interacts directly
    const onControlStart = () => {
      stateRef.current.animatingPreset = false;
    };
    controls.addEventListener('start', onControlStart);

    // 2. Procedural Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // 3. 3-Point Warm/Cool Studio Lighting + Softbox Area Lights
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1c1917, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.9);
    keyLight.position.set(4.5, 6.5, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -3.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
    rimLight.position.set(-4.5, 3.2, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxA = new THREE.RectAreaLight(0xffffff, 2.2, 4, 2);
      softboxA.position.set(-3.2, 3.6, 2.8);
      softboxA.lookAt(0, 0.3, 0);
      scene.add(softboxA);

      const softboxB = new THREE.RectAreaLight(0xfef3c7, 1.4, 3.5, 2);
      softboxB.position.set(3.4, 2.4, -2.6);
      softboxB.lookAt(0, 0.3, 0);
      scene.add(softboxB);
    }

    // 4. Grounding Architectural Pedestal & Contact Shadow
    const floorGeo = new THREE.PlaneGeometry(36, 36);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x121f18,
      roughness: 0.88,
      metalness: 0.05,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.04;
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);

    const gridHelper = new THREE.GridHelper(18, 24, 0x264132, 0x182b20);
    gridHelper.position.y = -0.02;
    scene.add(gridHelper);

    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.8, 3.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.005;
    scene.add(contactShadow);

    // 5. Initial 3D Product Assembly
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    let currentAssembly: BuiltBoardAssembly | null = null;
    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    const currentPlyOffsets: number[] = [];
    let currentThicknessFactor = 1.0;

    const applyPlyPositions = (instant: boolean, dt: number) => {
      if (!currentAssembly) return;
      const explodeFactor = stateRef.current.explode;
      const targetThick = stateRef.current.thicknessMm / 2.2;
      currentThicknessFactor = instant
        ? targetThick
        : THREE.MathUtils.damp(currentThicknessFactor, targetThick, 9, dt);

      let maxResidual = Math.abs(currentThicknessFactor - targetThick);

      currentAssembly.plies.forEach((ply, idx) => {
        const targetY =
          ply.baseY * currentThicknessFactor + ply.explodeOffset * explodeFactor;
        const prevY = currentPlyOffsets[idx] ?? targetY;
        const nextY = instant
          ? targetY
          : THREE.MathUtils.damp(prevY, targetY, 9, dt);
        currentPlyOffsets[idx] = nextY;
        ply.object.position.y = nextY;

        if (ply.scaleWithThickness) {
          ply.object.scale.y = THREE.MathUtils.clamp(currentThicknessFactor, 0.55, 1.6);
        }
        maxResidual = Math.max(maxResidual, Math.abs(nextY - targetY));
      });

      return maxResidual > 0.0015;
    };

    const rebuildModel = (grade: BoardGrade, nextMode: VisualizerMode) => {
      if (currentAssembly) {
        modelRoot.remove(currentAssembly.group);
        currentAssembly.dispose();
      }
      currentAssembly = buildBoardAssembly(grade, nextMode, maxAniso, isSoftwareGl);
      modelRoot.add(currentAssembly.group);
      currentPlyOffsets.length = currentAssembly.plies.length;
      currentAssembly.plies.forEach((p, idx) => {
        currentPlyOffsets[idx] = p.baseY + p.explodeOffset * stateRef.current.explode;
      });
      applyPlyPositions(true, 0);
      requestRender();
    };

    // 6. Coalesced On-Demand Rendering Loop + Software WebGL Pacing
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        let needsMoreFrames = false;

        // Smoothly damp camera preset transitions
        if (stateRef.current.animatingPreset) {
          _goalPos.set(...stateRef.current.presetPos);
          _goalTarget.set(...stateRef.current.presetTarget);

          if (prefersReducedMotion || isSoftwareGl) {
            camera.position.copy(_goalPos);
            controls.target.copy(_goalTarget);
            stateRef.current.animatingPreset = false;
          } else {
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _goalPos.x, 7, dt);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _goalPos.y, 7, dt);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _goalPos.z, 7, dt);

            controls.target.x = THREE.MathUtils.damp(controls.target.x, _goalTarget.x, 7, dt);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, _goalTarget.y, 7, dt);
            controls.target.z = THREE.MathUtils.damp(controls.target.z, _goalTarget.z, 7, dt);

            if (
              camera.position.distanceTo(_goalPos) < 0.015 &&
              controls.target.distanceTo(_goalTarget) < 0.015
            ) {
              camera.position.copy(_goalPos);
              controls.target.copy(_goalTarget);
              stateRef.current.animatingPreset = false;
            } else {
              needsMoreFrames = true;
            }
          }
        }

        // Smoothly damp ply explode & thickness transitions
        if (applyPlyPositions(prefersReducedMotion || isSoftwareGl, dt)) {
          needsMoreFrames = true;
        }

        const dampingActive = controls.update();
        if (dampingActive && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    const onControlsChange = () => requestRender();
    controls.addEventListener('change', onControlsChange);

    sceneApiRef.current = { requestRender, rebuildModel };
    rebuildModel(selectedGrade, mode);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ResizeObserver for crisp responsive framing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    // WebGL context loss/restore resilience
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      currentAssembly?.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      sceneApiRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      id="visualizer"
      className="py-20 sm:py-24 bg-[#0B140F] text-white border-y border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#4ADE80] mb-2">
              Interactive 3D Engineering Studio
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Inspect Multilayer Board Architecture in Real Time
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            Drag to orbit, scroll to zoom, and separate individual plies to verify liner coatings,
            recycled core density, and calibrated caliper thickness from 1.0 mm to 3.5 mm.
          </p>
        </div>

        {/* 3D Viewport Container */}
        <div className="relative w-full h-[540px] sm:h-[620px] rounded-2xl overflow-hidden border border-white/15 bg-[#0E1813]">
          {/* Dedicated isolated WebGL canvas mount */}
          <div
            ref={canvasMountRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D visualization of Accurate Multilayer rigid paper board"
          />

          {/* WebGL Fallback (Zero broken void) */}
          {webglUnavailable && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#0E1813]">
              <img
                src="/src/assets/images/hero_rigid_board_stack_1797426876671.jpg"
                alt="Accurate Multilayer rigid paper board cross-section"
                referrerPolicy="no-referrer"
                className="w-full max-w-lg h-56 object-cover rounded-xl mb-6 border border-white/15"
              />
              <h3 className="text-xl font-semibold text-white mb-2">{selectedGrade.name}</h3>
              <p className="text-sm text-slate-300 max-w-md">
                {selectedGrade.description}
              </p>
            </div>
          )}

          {/* Top-Left Minimal Spec Readout (Solid surface, no backdrop-blur over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto sm:max-w-sm z-10">
            <div className="pointer-events-auto bg-[#0C1410]/92 border border-white/15 rounded-xl p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#4ADE80] uppercase tracking-wider">
                    {selectedGrade.categoryLabel}
                  </p>
                  <h3 className="text-base sm:text-lg font-semibold text-white mt-0.5">
                    {selectedGrade.name}
                  </h3>
                </div>
                <span className="font-mono text-sm font-medium text-white tabular-nums bg-white/10 px-2.5 py-1 rounded-md shrink-0">
                  {thicknessMm.toFixed(1)} mm
                </span>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/25 shrink-0"
                    style={{ backgroundColor: selectedGrade.layers.topColor }}
                  />
                  <span className="truncate">Top: {selectedGrade.layers.topLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/25 shrink-0"
                    style={{ backgroundColor: selectedGrade.layers.coreColor }}
                  />
                  <span className="truncate">Core: {selectedGrade.layers.coreLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/25 shrink-0"
                    style={{ backgroundColor: selectedGrade.layers.bottomColor }}
                  />
                  <span className="truncate">Back: {selectedGrade.layers.bottomLabel}</span>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-400">
                  Tol: ±0.05 mm · ±3% GSM
                </span>
                <button
                  type="button"
                  onClick={() => onRequestSampleQuote(selectedGrade.name, thicknessMm)}
                  className="text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Quote This Grade →
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Bottom Control Dock (Zero Center Viewport Occlusion) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 px-3 sm:px-5 flex flex-col items-center z-20">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-200 bg-[#0C1410]/95 hover:bg-[#17281F] border border-white/15 rounded-t-lg transition-colors cursor-pointer"
              aria-expanded={!dockCollapsed}
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  Show Controls
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  Hide Controls
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="pointer-events-auto w-full max-w-[940px] bg-[#0C1410]/95 border border-white/15 rounded-xl p-3 sm:p-4 space-y-3">
                {/* Row 1: Grade Swatches */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {BOARD_GRADES.map((grade) => {
                    const active = grade.id === selectedGrade.id;
                    return (
                      <button
                        key={grade.id}
                        type="button"
                        onClick={() => onSelectGrade(grade.id)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#15803D] text-white'
                            : 'bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-sm border border-white/30 shrink-0"
                          style={{ backgroundColor: grade.layers.topColor }}
                        />
                        {grade.shortName}
                      </button>
                    );
                  })}
                </div>

                {/* Row 2: Mode, Exploded Slider, Thickness Caliper, Camera Presets */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                  {/* Assembly Mode */}
                  <div className="flex items-center gap-1 bg-white/8 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setMode('sheet')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        mode === 'sheet'
                          ? 'bg-white text-[#0F291E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Board Plies
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('box')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        mode === 'box'
                          ? 'bg-white text-[#0F291E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Package className="w-3.5 h-3.5" />
                      Rigid Box
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('coaster')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        mode === 'coaster'
                          ? 'bg-white text-[#0F291E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Coasters
                    </button>
                  </div>

                  {/* Exploded Separation Slider */}
                  <label className="flex items-center gap-2.5 text-xs text-slate-300">
                    <span className="whitespace-nowrap">Explode Plies</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={explode}
                      onChange={(e) => setExplode(parseFloat(e.target.value))}
                      className="spec-slider w-24 sm:w-28"
                      aria-label="Explode multilayer board plies"
                    />
                    <span className="font-mono text-white tabular-nums w-9 text-right">
                      {Math.round(explode * 100)}%
                    </span>
                  </label>

                  {/* Thickness Caliper Slider */}
                  <label className="flex items-center gap-2.5 text-xs text-slate-300">
                    <span className="whitespace-nowrap">Caliper</span>
                    <input
                      type="range"
                      min={1.0}
                      max={3.5}
                      step={0.1}
                      value={thicknessMm}
                      onChange={(e) => setThicknessMm(parseFloat(e.target.value))}
                      className="spec-slider w-24 sm:w-28"
                      aria-label="Board caliper thickness in millimeters"
                    />
                    <span className="font-mono text-white tabular-nums w-12 text-right">
                      {thicknessMm.toFixed(1)}mm
                    </span>
                  </label>

                  {/* Camera Presets & Reset */}
                  <div className="flex items-center gap-1">
                    {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectCameraPreset(key)}
                        className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          cameraPreset === key
                            ? 'bg-white/20 text-white font-medium'
                            : 'text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {CAMERA_PRESETS[key].label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={handleResetView}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                      aria-label="Reset 3D view"
                      title="Reset 3D view"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
