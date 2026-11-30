'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export type AtelierLandmarkId = 'atelier' | 'fitting' | 'dropoff';

export interface CameraCommand {
  type: 'zoomIn' | 'zoomOut' | 'reset';
  tick: number;
}

interface LandmarkCoord {
  id: AtelierLandmarkId;
  target: [number, number, number];
  camera: [number, number, number];
}

const LANDMARK_VIEWS: Record<AtelierLandmarkId, LandmarkCoord> = {
  atelier: {
    id: 'atelier',
    target: [0, 0.8, 0],
    camera: [9.5, 7.6, 10.8],
  },
  fitting: {
    id: 'fitting',
    target: [-2.8, 0.7, -2.1],
    camera: [5.4, 6.2, 6.4],
  },
  dropoff: {
    id: 'dropoff',
    target: [1.8, 0.3, 3.6],
    camera: [8.8, 5.4, 10.2],
  },
};

interface PaletteColors {
  bg: number;
  plinth: number;
  road: number;
  roadLine: number;
  contextBlock: number;
  pavilionBase: number;
  pavilionRoof: number;
  accent: number;
  foliage: number;
}

function getPalette(isDark: boolean): PaletteColors {
  return isDark
    ? {
        bg: 0x121110,
        plinth: 0x1c1a17,
        road: 0x26231f,
        roadLine: 0x474139,
        contextBlock: 0x2d2924,
        pavilionBase: 0x3b352d,
        pavilionRoof: 0xc27b52,
        accent: 0xd4895c,
        foliage: 0x394435,
      }
    : {
        bg: 0xece9e1,
        plinth: 0xf6f4ef,
        road: 0xdad4c8,
        roadLine: 0xb0a89a,
        contextBlock: 0xddd7cb,
        pavilionBase: 0xfdfcfa,
        pavilionRoof: 0x8c4a27,
        accent: 0x8c4a27,
        foliage: 0x6e7861,
      };
}

export function AtelierMapCanvas({
  activeLandmark,
  onSelectLandmark,
  isDark,
  reducedMotion,
  cameraCommand,
  onInteractiveChange,
}: {
  activeLandmark: AtelierLandmarkId;
  onSelectLandmark: (id: AtelierLandmarkId) => void;
  isDark: boolean;
  reducedMotion: boolean;
  cameraCommand: CameraCommand | null;
  onInteractiveChange?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const onSelectRef = useRef(onSelectLandmark);
  const onInteractRef = useRef(onInteractiveChange);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const goalPosRef = useRef(new THREE.Vector3(...LANDMARK_VIEWS.atelier.camera));
  const goalTargetRef = useRef(new THREE.Vector3(...LANDMARK_VIEWS.atelier.target));
  const gliddingRef = useRef(false);
  const themeRefs = useRef<{
    scene: THREE.Scene;
    plinthMat: THREE.MeshStandardMaterial;
    roadMat: THREE.MeshStandardMaterial;
    lineMat: THREE.MeshBasicMaterial;
    contextMat: THREE.MeshStandardMaterial;
    pavilionMat: THREE.MeshStandardMaterial;
    roofMat: THREE.MeshStandardMaterial;
    accentMat: THREE.MeshStandardMaterial;
    foliageMat: THREE.MeshStandardMaterial;
  } | null>(null);

  useEffect(() => {
    onSelectRef.current = onSelectLandmark;
  }, [onSelectLandmark]);

  useEffect(() => {
    onInteractRef.current = onInteractiveChange;
  }, [onInteractiveChange]);

  // Glide camera cleanly whenever activeLandmark changes
  useEffect(() => {
    const view = LANDMARK_VIEWS[activeLandmark];
    goalPosRef.current.set(...view.camera);
    goalTargetRef.current.set(...view.target);
    gliddingRef.current = true;
  }, [activeLandmark]);

  // Respond to external Zoom In / Zoom Out / Reset controls
  useEffect(() => {
    if (!cameraCommand) return;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    if (cameraCommand.type === 'reset') {
      const home = LANDMARK_VIEWS.atelier;
      goalPosRef.current.set(...home.camera);
      goalTargetRef.current.set(...home.target);
      gliddingRef.current = true;
      return;
    }

    const dir = camera.position.clone().sub(controls.target);
    const currentDist = dir.length();
    const factor = cameraCommand.type === 'zoomIn' ? 0.78 : 1.25;
    const nextDist = THREE.MathUtils.clamp(currentDist * factor, 6.5, 22);
    dir.normalize().multiplyScalar(nextDist);
    goalPosRef.current.copy(controls.target).add(dir);
    goalTargetRef.current.copy(controls.target);
    gliddingRef.current = true;
  }, [cameraCommand]);

  // Sync palette without tearing down WebGL context
  useEffect(() => {
    const refs = themeRefs.current;
    if (!refs) return;
    const p = getPalette(isDark);
    refs.scene.background = new THREE.Color(p.bg);
    refs.scene.fog = new THREE.Fog(p.bg, 18, 36);
    refs.plinthMat.color.setHex(p.plinth);
    refs.roadMat.color.setHex(p.road);
    refs.lineMat.color.setHex(p.roadLine);
    refs.contextMat.color.setHex(p.contextBlock);
    refs.pavilionMat.color.setHex(p.pavilionBase);
    refs.roofMat.color.setHex(p.pavilionRoof);
    refs.accentMat.color.setHex(p.accent);
    refs.foliageMat.color.setHex(p.foliage);
  }, [isDark]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      window.requestAnimationFrame(() => setWebglError(true));
      return;
    }

    const width = Math.max(host.clientWidth, 300);
    const height = Math.max(host.clientHeight, 320);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    host.appendChild(renderer.domElement);

    const palette = getPalette(isDark);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(palette.bg);
    scene.fog = new THREE.Fog(palette.bg, 18, 36);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.2, 80);
    camera.position.set(...LANDMARK_VIEWS.atelier.camera);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // Keep page scrolling with Lenis unobstructed
    controls.minDistance = 6.5;
    controls.maxDistance = 22;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI / 2.25;
    controls.target.set(...LANDMARK_VIEWS.atelier.target);
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.45;
    controlsRef.current = controls;

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const hemi = new THREE.HemisphereLight(0xfdfcfa, 0x3b352d, 0.55);
    const dirLight = new THREE.DirectionalLight(0xfff4e2, 1.85);
    dirLight.position.set(11, 16, 9);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 42;
    dirLight.shadow.camera.left = -13;
    dirLight.shadow.camera.right = 13;
    dirLight.shadow.camera.top = 13;
    dirLight.shadow.camera.bottom = -13;
    dirLight.shadow.bias = -0.0005;
    scene.add(ambient, hemi, dirLight);

    // Materials
    const plinthMat = new THREE.MeshStandardMaterial({ color: palette.plinth, roughness: 0.92 });
    const roadMat = new THREE.MeshStandardMaterial({ color: palette.road, roughness: 0.95 });
    const lineMat = new THREE.MeshBasicMaterial({ color: palette.roadLine });
    const contextMat = new THREE.MeshStandardMaterial({ color: palette.contextBlock, roughness: 0.85 });
    const pavilionMat = new THREE.MeshStandardMaterial({ color: palette.pavilionBase, roughness: 0.65 });
    const roofMat = new THREE.MeshStandardMaterial({ color: palette.pavilionRoof, roughness: 0.55 });
    const accentMat = new THREE.MeshStandardMaterial({
      color: palette.accent,
      roughness: 0.35,
      metalness: 0.25,
    });
    const foliageMat = new THREE.MeshStandardMaterial({ color: palette.foliage, roughness: 0.88 });

    themeRefs.current = {
      scene,
      plinthMat,
      roadMat,
      lineMat,
      contextMat,
      pavilionMat,
      roofMat,
      accentMat,
      foliageMat,
    };

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeometries.push(g);
      return g;
    };

    // Base plinth + Kemang streets
    const plinth = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(24, 0.4, 24)), plinthMat);
    plinth.position.y = -0.2;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const roadSouth = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(24, 0.04, 2.2)), roadMat);
    roadSouth.position.set(0, 0.01, 4.6);
    roadSouth.receiveShadow = true;
    const roadRaya = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(2.4, 0.04, 24)), roadMat);
    roadRaya.position.set(5.4, 0.01, 0);
    roadRaya.receiveShadow = true;
    const roadLane1 = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(24, 0.05, 0.05)), lineMat);
    roadLane1.position.set(0, 0.02, 4.6);
    const roadLane2 = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(0.05, 0.05, 24)), lineMat);
    roadLane2.position.set(5.4, 0.02, 0);
    scene.add(roadSouth, roadRaya, roadLane1, roadLane2);

    // Surrounding Kemang Architectural Massing
    const contextCoords: Array<[number, number, number, number, number]> = [
      [-6.8, -5.2, 3.2, 1.3, 2.4],
      [-7.2, 0.4, 2.6, 1.1, 3.4],
      [-5.6, 8.2, 3.6, 1.4, 2.2],
      [0.8, -6.8, 3.4, 1.2, 2.6],
      [9.0, -4.5, 2.8, 1.8, 3.2],
      [9.2, 1.6, 3.0, 1.4, 2.8],
      [8.8, 8.4, 2.8, 1.2, 2.4],
      [-1.4, 8.6, 3.2, 1.5, 2.4],
    ];
    for (const [x, z, w, h, d] of contextCoords) {
      const box = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(w, h, d)), contextMat);
      box.position.set(x, h / 2, z);
      box.castShadow = true;
      box.receiveShadow = true;
      scene.add(box);
    }

    // Courtyard foliage clusters
    const treePositions: Array<[number, number, number]> = [
      [-1.6, 0.5, 2.7],
      [2.4, 0.45, -1.8],
      [-4.2, 0.55, -0.5],
      [3.5, 0.48, 2.4],
      [-0.6, 0.52, -4.2],
    ];
    for (const [x, r, z] of treePositions) {
      const trunk = new THREE.Mesh(registerGeo(new THREE.CylinderGeometry(0.06, 0.09, 0.7, 6)), roofMat);
      trunk.position.set(x, 0.35, z);
      trunk.castShadow = true;
      const canopy = new THREE.Mesh(registerGeo(new THREE.DodecahedronGeometry(r, 0)), foliageMat);
      canopy.position.set(x, 0.85, z);
      canopy.castShadow = true;
      scene.add(trunk, canopy);
    }

    // Landmark Hitbox Registry
    const clickablePins: THREE.Object3D[] = [];
    const pinMarkers: THREE.Mesh[] = [];
    const beaconRing = new THREE.Mesh(
      registerGeo(new THREE.RingGeometry(0.45, 0.56, 32)),
      accentMat
    );
    beaconRing.rotation.x = -Math.PI / 2;
    beaconRing.position.set(0, 0.05, 0);
    scene.add(beaconRing);

    // 1. Main NUSA MAISON Atelier Pavilion
    const pavilionGroup = new THREE.Group();
    const baseHall = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(3.4, 1.4, 2.8)), pavilionMat);
    baseHall.position.y = 0.7;
    baseHall.castShadow = true;
    baseHall.receiveShadow = true;
    const upperGallery = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(2.6, 0.85, 2.0)), pavilionMat);
    upperGallery.position.set(0.2, 1.75, -0.1);
    upperGallery.castShadow = true;
    const pitchedCanopy = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(3.8, 0.14, 3.1)), roofMat);
    pitchedCanopy.position.set(0.15, 2.24, -0.1);
    pitchedCanopy.castShadow = true;

    const mainBeacon = new THREE.Mesh(registerGeo(new THREE.OctahedronGeometry(0.26, 0)), accentMat);
    mainBeacon.position.set(0, 3.05, 0);
    mainBeacon.userData.landmarkId = 'atelier';
    pinMarkers.push(mainBeacon);
    clickablePins.push(mainBeacon, baseHall, upperGallery);
    baseHall.userData.landmarkId = 'atelier';
    upperGallery.userData.landmarkId = 'atelier';

    pavilionGroup.add(baseHall, upperGallery, pitchedCanopy, mainBeacon);
    scene.add(pavilionGroup);

    // 2. North Archive & Fitting Wing
    const fittingMesh = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(2.1, 1.15, 1.9)), pavilionMat);
    fittingMesh.position.set(-2.9, 0.575, -2.2);
    fittingMesh.castShadow = true;
    fittingMesh.receiveShadow = true;
    fittingMesh.userData.landmarkId = 'fitting';
    const fittingCap = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(2.2, 0.1, 2.0)), contextMat);
    fittingCap.position.set(-2.9, 1.2, -2.2);
    fittingCap.castShadow = true;
    const fittingBeacon = new THREE.Mesh(registerGeo(new THREE.OctahedronGeometry(0.2, 0)), accentMat);
    fittingBeacon.position.set(-2.9, 2.0, -2.2);
    fittingBeacon.userData.landmarkId = 'fitting';
    pinMarkers.push(fittingBeacon);
    clickablePins.push(fittingMesh, fittingBeacon);
    scene.add(fittingMesh, fittingCap, fittingBeacon);

    // 3. South Drop-off Plaza along Jl. Kemang Selatan VIII
    const plazaMesh = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(2.6, 0.14, 1.5)), roofMat);
    plazaMesh.position.set(1.6, 0.07, 3.0);
    plazaMesh.receiveShadow = true;
    plazaMesh.userData.landmarkId = 'dropoff';
    const dropoffBeacon = new THREE.Mesh(registerGeo(new THREE.OctahedronGeometry(0.2, 0)), accentMat);
    dropoffBeacon.position.set(1.6, 1.15, 3.0);
    dropoffBeacon.userData.landmarkId = 'dropoff';
    pinMarkers.push(dropoffBeacon);
    clickablePins.push(plazaMesh, dropoffBeacon);
    scene.add(plazaMesh, dropoffBeacon);

    // Raycaster Interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const setPointerFromEvent = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(
        ((ev.clientX - rect.left) / rect.width) * 2 - 1,
        -((ev.clientY - rect.top) / rect.height) * 2 + 1
      );
    };

    const handlePointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
      controls.autoRotate = false;
      gliddingRef.current = false;
      onInteractRef.current?.();
    };

    const handlePointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (dist > 6) return; // Dragged rather than clicked
      setPointerFromEvent(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickablePins, false);
      const hitId = hits[0]?.object?.userData?.landmarkId as AtelierLandmarkId | undefined;
      if (hitId) {
        onSelectRef.current(hitId);
      }
    };

    const handlePointerMove = (ev: PointerEvent) => {
      setPointerFromEvent(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickablePins, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    const timer = new THREE.Timer();
    timer.connect(document);

    const handleResize = () => {
      if (!host) return;
      const w = Math.max(host.clientWidth, 300);
      const h = Math.max(host.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    const renderLoop = () => {
      timer.update();
      if (!inView) return;
      const delta = Math.min(timer.getDelta(), 0.1);
      const elapsed = timer.getElapsed();

      if (gliddingRef.current) {
        const lerpStep = reducedMotion ? 1 : 1 - Math.exp(-5.5 * delta);
        camera.position.lerp(goalPosRef.current, lerpStep);
        controls.target.lerp(goalTargetRef.current, lerpStep);
        if (
          camera.position.distanceTo(goalPosRef.current) < 0.04 &&
          controls.target.distanceTo(goalTargetRef.current) < 0.04
        ) {
          gliddingRef.current = false;
        }
      }

      if (!reducedMotion) {
        pinMarkers.forEach((pin, idx) => {
          pin.rotation.y += delta * 1.1;
          const baseH = idx === 0 ? 3.05 : idx === 1 ? 2.0 : 1.15;
          pin.position.y = baseH + Math.sin(elapsed * 2 + idx) * 0.08;
        });
        const pulseScale = 1 + (Math.sin(elapsed * 2.2) * 0.12 + 0.12);
        beaconRing.scale.set(pulseScale, pulseScale, 1);
      }

      controls.update(delta);
      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(renderLoop);

    return () => {
      io.disconnect();
      ro.disconnect();
      renderer.setAnimationLoop(null);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      controls.dispose();
      timer.dispose();

      for (const geo of disposableGeometries) {
        geo.dispose();
      }
      plinthMat.dispose();
      roadMat.dispose();
      lineMat.dispose();
      contextMat.dispose();
      pavilionMat.dispose();
      roofMat.dispose();
      accentMat.dispose();
      foliageMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      themeRefs.current = null;
      controlsRef.current = null;
      cameraRef.current = null;
    };
    // Initialize WebGL once; live theme changes update materials cleanly via themeRefs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  if (webglError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-surface text-ink p-6 text-center gap-3">
        <p className="t-eyebrow text-accent">6°16&apos;24&quot;S 106°48&apos;52&quot;E</p>
        <p className="font-serif text-2xl text-ink">NUSA MAISON · Kemang Atelier</p>
        <p className="text-xs text-ink-muted max-w-md">
          Jl. Kemang Selatan VIII No. 18, Jakarta Selatan 12730
        </p>
      </div>
    );
  }

  return <div ref={hostRef} className="w-full h-full touch-pan-y" />;
}
