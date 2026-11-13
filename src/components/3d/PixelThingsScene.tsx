import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { sounds } from '../../utils/soundEffects';

interface PixelThingsSceneProps {
  mode?: 'interactive' | 'minimal';
  modelType?: 'procedural' | 'glb';
  glbPath?: string;
}

export const PixelThingsScene: React.FC<PixelThingsSceneProps> = ({
  modelType = 'procedural',
  glbPath = '/models/box-sample.glb',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 3D Scene Controls State
  const [isExploded, setIsExploded] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [isWireframe, setIsWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeModel, setActiveModel] = useState<'procedural' | 'glb'>(modelType);
  const [loadingModel, setLoadingModel] = useState(false);

  // References for animation loop
  const sceneRef = useRef<THREE.Scene | null>(null);
  const monolithGroupRef = useRef<THREE.Group | null>(null);
  const glbGroupRef = useRef<THREE.Group | null>(null);
  const explodeFactorRef = useRef(0);
  const pulseTimeRef = useRef(0);
  const wireframeRef = useRef(isWireframe);
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    wireframeRef.current = isWireframe;
    autoRotateRef.current = autoRotate;
  }, [isWireframe, autoRotate]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 5.5);

    // 2. Renderer with subtle pixel ratio
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // 3. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 3.5;
    controls.maxDistance = 8;
    controls.maxPolarAngle = Math.PI / 2 + 0.15; // Don't flip below ground
    controls.minPolarAngle = Math.PI / 6;

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0x0a101d, 2.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.8);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x0d9488, 2.2);
    fillLight.position.set(-4, -2, -3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x6366f1, 2.5);
    rimLight.position.set(0, 5, -5);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x14b8a6, 2, 4);
    coreLight.position.set(0, 0.8, 0);
    scene.add(coreLight);

    // 5. Create Procedural PixelThings Monolith
    const monolithGroup = new THREE.Group();
    monolithGroupRef.current = monolithGroup;
    scene.add(monolithGroup);

    // Materials
    const tealSatinMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0f4b54,
      roughness: 0.25,
      metalness: 0.35,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2,
      wireframe: false,
    });

    const insetMaterial = new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      roughness: 0.4,
      metalness: 0.2,
      emissive: 0x0d4a52,
      emissiveIntensity: 0.4,
    });

    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.6,
    });

    const strutMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      emissive: 0x0d9488,
      emissiveIntensity: 0.5,
      roughness: 0.3,
      metalness: 0.8,
    });

    // Base Cube (lower half)
    const baseCubeGeo = new THREE.BoxGeometry(1.6, 1.3, 1.6);
    const baseCube = new THREE.Mesh(baseCubeGeo, tealSatinMaterial);
    baseCube.position.set(0, -0.65, 0);
    monolithGroup.add(baseCube);

    // Inset Square Cutout (on front face of the cube)
    const cutoutGeo = new THREE.BoxGeometry(0.42, 0.42, 0.08);
    const cutoutMesh = new THREE.Mesh(cutoutGeo, insetMaterial);
    cutoutMesh.position.set(0.32, -0.65, 0.81);
    monolithGroup.add(cutoutMesh);

    // Upper Crystal Constellation / Lattice
    // Vertices corresponding to the iconic PixelThings geometric lattice
    const latticeNodes: THREE.Vector3[] = [
      // Base attachment nodes on top of the cube
      new THREE.Vector3(-0.7, 0.05, -0.7),
      new THREE.Vector3(0.7, 0.05, -0.7),
      new THREE.Vector3(0.7, 0.05, 0.7),
      new THREE.Vector3(-0.7, 0.05, 0.7),
      // Mid-level ring nodes
      new THREE.Vector3(-0.7, 0.85, -0.7),
      new THREE.Vector3(0.7, 0.85, -0.7),
      new THREE.Vector3(0.7, 0.85, 0.7),
      new THREE.Vector3(-0.7, 0.85, 0.7),
      // Center apex/inner diamond node
      new THREE.Vector3(0, 0.6, 0.45),
      new THREE.Vector3(0, 1.45, 0), // Highest apex
    ];

    const nodeMeshes: { mesh: THREE.Mesh; origPos: THREE.Vector3; dir: THREE.Vector3 }[] = [];
    const sphereGeo = new THREE.SphereGeometry(0.065, 24, 24);

    latticeNodes.forEach((pos) => {
      const sphere = new THREE.Mesh(sphereGeo, nodeMaterial);
      sphere.position.copy(pos);
      monolithGroup.add(sphere);
      const dir = pos.clone().normalize();
      if (dir.lengthSq() === 0) dir.set(0, 1, 0);
      nodeMeshes.push({ mesh: sphere, origPos: pos.clone(), dir });
    });

    // Connecting Struts (Edges of the lattice)
    const connections: [number, number][] = [
      // Vertical pillars from cube to mid
      [0, 4], [1, 5], [2, 6], [3, 7],
      // Mid ring perimeter
      [4, 5], [5, 6], [6, 7], [7, 4],
      // Connecting to inner apex & top apex
      [4, 9], [5, 9], [6, 9], [7, 9],
      [4, 8], [5, 8], [6, 8], [7, 8],
      [8, 9],
      // Cross supports
      [0, 8], [2, 8]
    ];

    const strutMeshes: { mesh: THREE.Mesh; nodeA: number; nodeB: number; origScale: number }[] = [];

    connections.forEach(([iA, iB]) => {
      const pA = latticeNodes[iA];
      const pB = latticeNodes[iB];
      const distance = pA.distanceTo(pB);

      const cylinderGeo = new THREE.CylinderGeometry(0.022, 0.022, distance, 12);
      const cylinder = new THREE.Mesh(cylinderGeo, strutMaterial);

      // Position and orient cylinder between points
      const midpoint = pA.clone().add(pB).multiplyScalar(0.5);
      cylinder.position.copy(midpoint);
      cylinder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pB.clone().sub(pA).normalize());

      monolithGroup.add(cylinder);
      strutMeshes.push({ mesh: cylinder, nodeA: iA, nodeB: iB, origScale: 1 });
    });

    // Floating ambient micro-voxels in orbit
    const floatingVoxels: { mesh: THREE.Mesh; origPos: THREE.Vector3; speed: number; rotSpeed: THREE.Vector3 }[] = [];
    const voxelGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const voxelMat = new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      roughness: 0.3,
      metalness: 0.4,
      emissive: 0x0d4a52,
      emissiveIntensity: 0.3,
    });

    for (let i = 0; i < 36; i++) {
      const mesh = new THREE.Mesh(voxelGeo, voxelMat);
      const r = 1.6 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.8;
      const pos = new THREE.Vector3(
        r * Math.cos(theta) * Math.cos(phi),
        r * Math.sin(phi),
        r * Math.sin(theta) * Math.cos(phi)
      );
      mesh.position.copy(pos);
      monolithGroup.add(mesh);
      floatingVoxels.push({
        mesh,
        origPos: pos.clone(),
        speed: 0.2 + Math.random() * 0.5,
        rotSpeed: new THREE.Vector3(Math.random() * 0.02, Math.random() * 0.02, Math.random() * 0.02)
      });
    }

    // 6. Ground subtle shadow plane
    const shadowGeo = new THREE.PlaneGeometry(6, 6);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.25 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.6;
    scene.add(shadowPlane);

    // Initial group tilt to mimic the isometric brand identity
    monolithGroup.rotation.y = Math.PI / 4;
    monolithGroup.rotation.x = 0.15;

    // 7. Render Loop with smooth lerp
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Controls update
      controls.update();

      // Auto rotation when enabled
      if (autoRotateRef.current) {
        monolithGroup.rotation.y += delta * 0.4;
      }

      // Floating gentle bobbing
      monolithGroup.position.y = Math.sin(time * 1.4) * 0.06;

      // Update wireframe state
      tealSatinMaterial.wireframe = wireframeRef.current;
      insetMaterial.wireframe = wireframeRef.current;

      // Interpolate Explode Factor
      const targetExplode = isExploded ? 1 : 0;
      explodeFactorRef.current += (targetExplode - explodeFactorRef.current) * 0.08;
      const factor = explodeFactorRef.current;

      // Explode nodes
      nodeMeshes.forEach(({ mesh, origPos, dir }) => {
        mesh.position.copy(origPos).addScaledVector(dir, factor * 1.2);
      });

      // Update and scale connecting struts during explode
      strutMeshes.forEach(({ mesh, nodeA, nodeB }) => {
        const pA = nodeMeshes[nodeA].mesh.position;
        const pB = nodeMeshes[nodeB].mesh.position;
        mesh.position.copy(pA).add(pB).multiplyScalar(0.5);
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pB.clone().sub(pA).normalize());
        mesh.scale.y = pA.distanceTo(pB) / nodeMeshes[nodeA].origPos.distanceTo(nodeMeshes[nodeB].origPos);
      });

      // Explode base cube downward slightly
      baseCube.position.y = -0.65 - factor * 0.5;
      cutoutMesh.position.y = -0.65 - factor * 0.5;

      // Animate floating micro-voxels
      floatingVoxels.forEach(({ mesh, origPos, speed, rotSpeed }) => {
        mesh.rotation.x += rotSpeed.x;
        mesh.rotation.y += rotSpeed.y;
        mesh.position.y = origPos.y + Math.sin(time * speed * 2) * 0.15;
        // Float outward on explode
        if (factor > 0.01) {
          mesh.position.addScaledVector(origPos.clone().normalize(), factor * 0.6);
        }
      });

      // Pulse wave animation
      if (isPulsing) {
        pulseTimeRef.current += delta * 4;
        const pulse = (Math.sin(pulseTimeRef.current) + 1) * 0.5;
        nodeMaterial.emissiveIntensity = 0.8 + pulse * 2.2;
        strutMaterial.emissiveIntensity = 0.5 + pulse * 1.8;
        coreLight.intensity = 2 + pulse * 3;
      } else {
        nodeMaterial.emissiveIntensity = 0.8;
        strutMaterial.emissiveIntensity = 0.5;
        coreLight.intensity = 2;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const newW = containerRef.current.clientWidth;
      const newH = containerRef.current.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      renderer.dispose();
    };
  }, [isExploded, isPulsing]);

  // Handle external GLB switch
  const handleToggleModelType = () => {
    sounds.playClick();
    if (activeModel === 'procedural') {
      setLoadingModel(true);
      const loader = new GLTFLoader();
      loader.load(
        glbPath,
        (gltf) => {
          if (sceneRef.current) {
            if (monolithGroupRef.current) {
              monolithGroupRef.current.visible = false;
            }
            if (glbGroupRef.current) {
              sceneRef.current.remove(glbGroupRef.current);
            }
            const glbModel = gltf.scene;
            glbModel.scale.set(1.5, 1.5, 1.5);
            glbModel.position.set(0, 0, 0);
            glbGroupRef.current = glbModel;
            sceneRef.current.add(glbModel);
          }
          setActiveModel('glb');
          setLoadingModel(false);
        },
        undefined,
        (error) => {
          console.warn('Failed to load external GLB model, keeping procedural:', error);
          setLoadingModel(false);
        }
      );
    } else {
      if (glbGroupRef.current && sceneRef.current) {
        sceneRef.current.remove(glbGroupRef.current);
      }
      if (monolithGroupRef.current) {
        monolithGroupRef.current.visible = true;
      }
      setActiveModel('procedural');
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-[480px] md:h-[580px] lg:h-[640px] select-none">
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing outline-none" />

      {/* 3D Interactive Control Toolbar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#0c111d]/85 backdrop-blur-md px-3 py-2 rounded-md border border-slate-800 text-xs text-slate-300 shadow-xl z-20">
        <button
          onClick={() => {
            sounds.playClick();
            setIsExploded(!isExploded);
          }}
          className={`px-2.5 py-1.5 rounded transition-colors ${
            isExploded
              ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
              : 'hover:bg-slate-800 text-slate-300 border border-transparent'
          }`}
          title="Décomposer le monolithe en éléments géométriques"
        >
          {isExploded ? 'Réassembler' : 'Déconstruire'}
        </button>

        <button
          onClick={() => {
            sounds.playPulse();
            setIsPulsing(!isPulsing);
          }}
          className={`px-2.5 py-1.5 rounded transition-colors ${
            isPulsing
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
              : 'hover:bg-slate-800 text-slate-300 border border-transparent'
          }`}
          title="Activer la pulsation d'énergie quantique"
        >
          {isPulsing ? 'Pulsation Active' : 'Pulsion Énergie'}
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setIsWireframe(!isWireframe);
          }}
          className={`px-2.5 py-1.5 rounded transition-colors ${
            isWireframe
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
              : 'hover:bg-slate-800 text-slate-300 border border-transparent'
          }`}
          title="Basculer en mode filaire architectural"
        >
          {isWireframe ? 'Vue Solide' : 'Filaire'}
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setAutoRotate(!autoRotate);
          }}
          className={`px-2.5 py-1.5 rounded transition-colors ${
            autoRotate
              ? 'bg-slate-800 text-teal-400'
              : 'hover:bg-slate-800 text-slate-400'
          }`}
          title="Basculer la rotation automatique"
        >
          {autoRotate ? 'Pause 3D' : 'Rotation'}
        </button>

        <button
          onClick={handleToggleModelType}
          disabled={loadingModel}
          className="hidden sm:inline-flex px-2.5 py-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors border border-slate-800"
          title="Tester le rendu avec un modèle 3D externe GLB libre"
        >
          {loadingModel ? 'Chargement...' : activeModel === 'procedural' ? 'Tester GLB Libre' : 'Retour Logo 3D'}
        </button>
      </div>

      {/* Floating 3D Interaction Hint */}
      <div className="absolute top-4 right-4 hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-slate-400 bg-slate-900/60 backdrop-blur-sm px-2.5 py-1 rounded border border-slate-800">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
        3D TEMPS RÉEL — GLISSER POUR PIVOTER
      </div>
    </div>
  );
};
