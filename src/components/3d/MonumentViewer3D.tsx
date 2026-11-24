import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Monument, LanguageCode } from '../../types';
import { fetchLiveWeather } from '../../services/weatherService';
import { useTranslation } from '../../hooks/useTranslation';
import { getLocalizedMonument } from '../../data/monumentsData';

interface MonumentViewer3DProps {
  monument: Monument;
  onClose: () => void;
  onOpenHistory?: (monument: Monument) => void;
  onOpenQuiz?: (monument: Monument) => void;
  onAskEcho?: (query: string) => void;
  language?: LanguageCode;
}

export const MonumentViewer3D: React.FC<MonumentViewer3DProps> = ({
  monument: rawMonument,
  onClose,
  onOpenHistory,
  onOpenQuiz,
  onAskEcho,
  language = 'en'
}) => {
  const t = useTranslation(language);
  const monument = React.useMemo(() => getLocalizedMonument(rawMonument, language), [rawMonument, language]);
  const mountRef = useRef<HTMLDivElement | null>(null);

  // States
  const [lightingMode, setLightingMode] = useState<'dawn' | 'day' | 'sunset' | 'night'>('sunset');
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(true);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [showHistoryOverlay, setShowHistoryOverlay] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeEchoQuery, setActiveEchoQuery] = useState<string>('');

  // Live Weather State
  const [weatherData, setWeatherData] = useState<{
    temp: number;
    condition: string;
    humidity: number;
    windSpeed: number;
  }>({
    temp: 28,
    condition: 'Clear Sky',
    humidity: 42,
    windSpeed: 12
  });

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const explodeOffsetRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Fetch real weather data
  useEffect(() => {
    if (monument.coordinates) {
      fetchLiveWeather(monument.location, monument.state, monument.coordinates)
        .then((data) => {
          if (data) {
            setWeatherData({
              temp: data.tempC,
              condition: data.condition,
              humidity: data.humidityPct,
              windSpeed: data.windSpeedKmh
            });
          }
        })
        .catch(() => {});
    }
  }, [monument]);

  // Fullscreen toggle handler
  const toggleFullscreenMode = () => {
    const elem = mountRef.current?.parentElement;
    if (!elem) return;
    if (!document.fullscreenElement) {
      elem.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.set(0, 16, 38);
    camera.lookAt(0, 6, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    // Clear mount
    while (mount.firstChild) {
      mount.removeChild(mount.firstChild);
    }
    mount.appendChild(renderer.domElement);

    // 2. Lighting & Fog presets based on mode
    const getLightingConfig = (mode: string) => {
      switch (mode) {
        case 'dawn':
          return {
            bg: 0x1f121d,
            fogColor: 0x1f121d,
            ambientColor: 0xffd1a4,
            ambientIntensity: 0.7,
            dirColor: 0xffa044,
            dirIntensity: 1.5,
            dirPos: [30, 25, 20],
            rimColor: 0x10b981
          };
        case 'day':
          return {
            bg: 0x081b16,
            fogColor: 0x081b16,
            ambientColor: 0xffffff,
            ambientIntensity: 0.85,
            dirColor: 0xfffaed,
            dirIntensity: 1.4,
            dirPos: [20, 45, 20],
            rimColor: 0xd4af37
          };
        case 'night':
          return {
            bg: 0x040810,
            fogColor: 0x040810,
            ambientColor: 0x223344,
            ambientIntensity: 0.45,
            dirColor: 0xd4af37,
            dirIntensity: 1.8,
            dirPos: [20, 40, 15],
            rimColor: 0x10b981
          };
        case 'sunset':
        default:
          return {
            bg: 0x1a0f0a,
            fogColor: 0x1a0f0a,
            ambientColor: 0xffaa77,
            ambientIntensity: 0.65,
            dirColor: 0xff6622,
            dirIntensity: 1.7,
            dirPos: [35, 18, 25],
            rimColor: 0xd4af37
          };
      }
    };

    const lightCfg = getLightingConfig(lightingMode);
    scene.background = new THREE.Color(lightCfg.bg);
    scene.fog = new THREE.FogExp2(lightCfg.fogColor, 0.012);

    const ambientLight = new THREE.AmbientLight(lightCfg.ambientColor, lightCfg.ambientIntensity);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    const dirLight = new THREE.DirectionalLight(lightCfg.dirColor, lightCfg.dirIntensity);
    dirLight.position.set(lightCfg.dirPos[0], lightCfg.dirPos[1], lightCfg.dirPos[2]);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);
    dirLightRef.current = dirLight;

    // Rim light for studio atmosphere
    const rimLight = new THREE.DirectionalLight(lightCfg.rimColor, 0.8);
    rimLight.position.set(-25, 20, -20);
    scene.add(rimLight);

    // 3. Floating Golden Dust Particles
    const particleGeo = new THREE.BufferGeometry();
    const particleCount = 200;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 60;
      posArray[i + 1] = Math.random() * 30;
      posArray[i + 2] = (Math.random() - 0.5) * 60;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.35,
      color: 0xd4af37,
      transparent: true,
      opacity: 0.65
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 4. Main 3D Monument Group
    const group = new THREE.Group();
    groupRef.current = group;
    scene.add(group);

    // Materials
    const marbleMat = new THREE.MeshStandardMaterial({
      color: monument.id === 'taj-mahal' || monument.id === 'victoria-memorial' ? 0xfefae0 : 0xe2e8f0,
      metalness: 0.1,
      roughness: 0.35,
      wireframe: isWireframe
    });

    const sandstoneMat = new THREE.MeshStandardMaterial({
      color: 0xc86432,
      roughness: 0.8,
      wireframe: isWireframe
    });

    const darkGraniteMat = new THREE.MeshStandardMaterial({
      color: 0x22332a,
      roughness: 0.6,
      wireframe: isWireframe
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.2,
      wireframe: isWireframe
    });

    // Base Platform
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x12241c,
      roughness: 0.7,
      wireframe: isWireframe
    });
    const baseGeo = new THREE.CylinderGeometry(15, 16, 1, 32);
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 0;
    baseMesh.receiveShadow = true;
    group.add(baseMesh);

    // BUILD MONUMENT GEOMETRIES BASED ON `threeDModelKey` OR `id`
    const key = monument.threeDModelKey || monument.id;

    if (key === 'taj_mahal' || key === 'taj-mahal') {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 16), marbleMat);
      plinth.position.y = 1.5;
      plinth.name = 'layer_base';
      group.add(plinth);

      const chamber = new THREE.Mesh(new THREE.BoxGeometry(10, 8, 10), marbleMat);
      chamber.position.y = 6.5;
      chamber.name = 'layer_body';
      group.add(chamber);

      const domeGeo = new THREE.SphereGeometry(4, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.75);
      const dome = new THREE.Mesh(domeGeo, marbleMat);
      dome.position.y = 13.5;
      dome.name = 'layer_dome';
      group.add(dome);

      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.5, 2.5, 16), goldMat);
      finial.position.y = 17;
      finial.name = 'layer_finial';
      group.add(finial);

      const cornerOffsets = [[-7, -7], [7, -7], [-7, 7], [7, 7]];
      cornerOffsets.forEach(([cx, cz]) => {
        const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1, 14, 16), marbleMat);
        minaret.position.set(cx, 8.5, cz);
        minaret.name = 'layer_minarets';
        group.add(minaret);

        const minCap = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 16), marbleMat);
        minCap.position.set(cx, 16, cz);
        minCap.name = 'layer_minarets';
        group.add(minCap);
      });
    } else if (key === 'charminar' || key === 'charminar') {
      const squareBase = new THREE.Mesh(new THREE.BoxGeometry(12, 8, 12), darkGraniteMat);
      squareBase.position.y = 4.5;
      squareBase.name = 'layer_base';
      group.add(squareBase);

      const topFloor = new THREE.Mesh(new THREE.BoxGeometry(11, 3, 11), marbleMat);
      topFloor.position.y = 10;
      topFloor.name = 'layer_body';
      group.add(topFloor);

      const cDome = new THREE.Mesh(new THREE.SphereGeometry(2.5, 24, 16), goldMat);
      cDome.position.y = 12.5;
      cDome.name = 'layer_dome';
      group.add(cDome);

      const minOffsets = [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]];
      minOffsets.forEach(([mx, mz]) => {
        const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 18, 16), marbleMat);
        minaret.position.set(mx, 9.5, mz);
        minaret.name = 'layer_minarets';
        group.add(minaret);

        const b1 = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.15, 16, 24), goldMat);
        b1.rotation.x = Math.PI / 2;
        b1.position.set(mx, 7, mz);
        b1.name = 'layer_minarets';
        group.add(b1);

        const domeCap = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 16), goldMat);
        domeCap.position.set(mx, 19, mz);
        domeCap.name = 'layer_minarets';
        group.add(domeCap);
      });
    } else if (key === 'golden_temple' || key === 'golden-temple') {
      const poolMat = new THREE.MeshPhysicalMaterial({ color: 0x10b981, roughness: 0.1, transmission: 0.6, transparent: true });
      const pool = new THREE.Mesh(new THREE.BoxGeometry(22, 0.5, 22), poolMat);
      pool.position.y = 0.5;
      group.add(pool);

      const island = new THREE.Mesh(new THREE.BoxGeometry(10, 1, 10), marbleMat);
      island.position.y = 1;
      group.add(island);

      const sanctuary = new THREE.Mesh(new THREE.BoxGeometry(8, 6, 8), goldMat);
      sanctuary.position.y = 4.5;
      sanctuary.name = 'layer_body';
      group.add(sanctuary);

      const gDome = new THREE.Mesh(new THREE.SphereGeometry(3, 24, 16), goldMat);
      gDome.position.y = 9;
      gDome.name = 'layer_dome';
      group.add(gDome);

      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.6, 2, 16), goldMat);
      finial.position.y = 12;
      finial.name = 'layer_finial';
      group.add(finial);

      const bridge = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 7), marbleMat);
      bridge.position.set(0, 1, 8.5);
      group.add(bridge);
    } else if (key === 'qutub_minar' || key === 'qutub-minar') {
      for (let i = 0; i < 5; i++) {
        const rTop = 2.5 - i * 0.35;
        const rBot = 3.0 - i * 0.35;
        const storey = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, 4, 24), sandstoneMat);
        storey.position.y = 2.5 + i * 4;
        storey.name = `layer_storey_${i}`;
        group.add(storey);

        const balcony = new THREE.Mesh(new THREE.TorusGeometry(rBot + 0.3, 0.2, 16, 32), goldMat);
        balcony.rotation.x = Math.PI / 2;
        balcony.position.y = i * 4 + 0.5;
        group.add(balcony);
      }
      // Iron Pillar
      const ironPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 7, 16), darkGraniteMat);
      ironPillar.position.set(7, 3.5, 3);
      group.add(ironPillar);
    } else if (key === 'khatu_shyam' || key === 'khatu-shyam-ji') {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(14, 2, 14), marbleMat);
      plinth.position.y = 1.5;
      group.add(plinth);

      const mandap = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), marbleMat);
      mandap.position.y = 5.5;
      mandap.name = 'layer_body';
      group.add(mandap);

      const gateMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0, metalness: 0.8, roughness: 0.2 });
      const gate = new THREE.Mesh(new THREE.BoxGeometry(4, 5, 1), gateMat);
      gate.position.set(0, 4.5, 5.1);
      group.add(gate);

      const spire = new THREE.Mesh(new THREE.ConeGeometry(4, 8, 16), goldMat);
      spire.position.y = 12.5;
      spire.name = 'layer_dome';
      group.add(spire);

      const kalash = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 16), goldMat);
      kalash.position.y = 17;
      kalash.name = 'layer_finial';
      group.add(kalash);
    } else if (key === 'badrinath') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 12), darkGraniteMat);
      base.position.y = 1;
      group.add(base);

      const body = new THREE.Mesh(new THREE.BoxGeometry(12, 7, 9), new THREE.MeshStandardMaterial({ color: 0xf4a261, roughness: 0.5 }));
      body.position.y = 5.5;
      body.name = 'layer_body';
      group.add(body);

      const arch = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 1.5), new THREE.MeshStandardMaterial({ color: 0xe76f51 }));
      arch.position.set(0, 4, 4.8);
      group.add(arch);

      const goldSpire = new THREE.Mesh(new THREE.ConeGeometry(3.5, 9, 12), goldMat);
      goldSpire.position.y = 13.5;
      goldSpire.name = 'layer_dome';
      group.add(goldSpire);
    } else if (key === 'kedarnath') {
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x556677, roughness: 0.8 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(18, 3, 14), stoneMat);
      base.position.y = 1.5;
      group.add(base);

      const hall = new THREE.Mesh(new THREE.BoxGeometry(12, 8, 10), stoneMat);
      hall.position.y = 7;
      hall.name = 'layer_body';
      group.add(hall);

      const spire = new THREE.Mesh(new THREE.ConeGeometry(4.5, 10, 8), stoneMat);
      spire.position.y = 16;
      spire.name = 'layer_dome';
      group.add(spire);

      const trishul = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 4, 8), goldMat);
      trishul.position.y = 22;
      trishul.name = 'layer_finial';
      group.add(trishul);
    } else if (key === 'amarnath') {
      const caveMat = new THREE.MeshStandardMaterial({ color: 0x3a4f59, roughness: 0.9 });
      const cave = new THREE.Mesh(new THREE.CylinderGeometry(10, 14, 16, 16, 1, true, Math.PI * 0.2, Math.PI * 1.6), caveMat);
      cave.position.y = 8;
      group.add(cave);

      const iceMat = new THREE.MeshPhysicalMaterial({
        color: 0xa0e0ff,
        transmission: 0.85,
        opacity: 0.9,
        transparent: true,
        roughness: 0.1
      });
      const iceLingam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2, 7, 32), iceMat);
      iceLingam.position.set(0, 4.5, -2);
      iceLingam.name = 'layer_body';
      group.add(iceLingam);
    } else if (key === 'statue_unity' || key === 'statue-of-unity') {
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 6, 8), darkGraniteMat);
      pedestal.position.y = 3.5;
      group.add(pedestal);

      const body = new THREE.Mesh(new THREE.CylinderGeometry(2, 3, 14, 16), new THREE.MeshStandardMaterial({ color: 0xc88e40, roughness: 0.4 }));
      body.position.y = 13.5;
      body.name = 'layer_body';
      group.add(body);

      const head = new THREE.Mesh(new THREE.SphereGeometry(1.8, 16, 16), goldMat);
      head.position.y = 21.5;
      head.name = 'layer_dome';
      group.add(head);
    } else if (key === 'red_fort' || key === 'red-fort') {
      const fortWall = new THREE.Mesh(new THREE.BoxGeometry(18, 6, 12), sandstoneMat);
      fortWall.position.y = 3.5;
      group.add(fortWall);

      const gate = new THREE.Mesh(new THREE.BoxGeometry(6, 8, 13), sandstoneMat);
      gate.position.y = 4.5;
      gate.name = 'layer_body';
      group.add(gate);

      const min1 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 12, 16), sandstoneMat);
      min1.position.set(-3, 10, 6);
      group.add(min1);

      const min2 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 12, 16), sandstoneMat);
      min2.position.set(3, 10, 6);
      group.add(min2);
    } else if (key === 'hawa_mahal' || key === 'hawa-mahal') {
      for (let level = 0; level < 5; level++) {
        const w = 14 - level * 2;
        const storey = new THREE.Mesh(new THREE.BoxGeometry(w, 2.5, 2), sandstoneMat);
        storey.position.set(0, 1.5 + level * 2.5, 0);
        storey.name = `layer_storey_${level}`;
        group.add(storey);
      }
    } else if (key === 'konark') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 16), sandstoneMat);
      base.position.y = 2;
      group.add(base);

      const sanctum = new THREE.Mesh(new THREE.ConeGeometry(5, 12, 16), sandstoneMat);
      sanctum.position.y = 9.5;
      sanctum.name = 'layer_dome';
      group.add(sanctum);

      // Carved wheels
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.2, 12, 24), goldMat);
        wheel.position.set(Math.cos(angle) * 8.2, 2, Math.sin(angle) * 8.2);
        group.add(wheel);
      }
    } else if (key === 'sanchi' || key === 'sanchi-stupa') {
      const stupaDome = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), sandstoneMat);
      stupaDome.position.y = 1;
      stupaDome.name = 'layer_body';
      group.add(stupaDome);

      const harmika = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 3), marbleMat);
      harmika.position.y = 8;
      group.add(harmika);

      const chhatra = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.5, 16), goldMat);
      chhatra.position.y = 9.5;
      chhatra.name = 'layer_finial';
      group.add(chhatra);
    } else {
      // Default Generic Monument (Fort / Temple)
      const base = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 14), sandstoneMat);
      base.position.y = 3;
      group.add(base);

      const spire = new THREE.Mesh(new THREE.ConeGeometry(4.5, 10, 16), marbleMat);
      spire.position.y = 10.5;
      spire.name = 'layer_dome';
      group.add(spire);

      const topGold = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 16), goldMat);
      topGold.position.y = 16;
      topGold.name = 'layer_finial';
      group.add(topGold);
    }

    // 5. Mouse Orbit & Drag Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !groupRef.current) return;
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };

      groupRef.current.rotation.y += deltaMove.x * 0.008;
      groupRef.current.rotation.x += deltaMove.y * 0.005;
      groupRef.current.rotation.x = Math.max(-0.5, Math.min(0.8, groupRef.current.rotation.x));

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleWheel = (e: WheelEvent) => {
      if (!cameraRef.current) return;
      e.preventDefault();
      cameraRef.current.position.z += e.deltaY * 0.03;
      cameraRef.current.position.z = Math.max(18, Math.min(70, cameraRef.current.position.z));
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    domElem.addEventListener('wheel', handleWheel, { passive: false });

    // Touch event handlers for mobile
    let touchStartDist = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2) {
        touchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDragging && groupRef.current) {
        const deltaMove = {
          x: e.touches[0].clientX - previousMousePosition.x,
          y: e.touches[0].clientY - previousMousePosition.y
        };
        groupRef.current.rotation.y += deltaMove.x * 0.008;
        groupRef.current.rotation.x += deltaMove.y * 0.005;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2 && cameraRef.current) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const delta = touchStartDist - dist;
        cameraRef.current.position.z += delta * 0.05;
        cameraRef.current.position.z = Math.max(18, Math.min(70, cameraRef.current.position.z));
        touchStartDist = dist;
      }
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    domElem.addEventListener('touchstart', handleTouchStart);
    domElem.addEventListener('touchmove', handleTouchMove);
    domElem.addEventListener('touchend', handleTouchEnd);

    // 6. Animation Loop
    const animate = () => {
      if (groupRef.current && isAutoRotate && !isDragging) {
        groupRef.current.rotation.y += 0.004;
      }

      // Explode Mode Smooth Interpolation
      const targetExplode = isExploded ? 1 : 0;
      explodeOffsetRef.current += (targetExplode - explodeOffsetRef.current) * 0.08;

      if (groupRef.current) {
        groupRef.current.children.forEach((child) => {
          if (child.name === 'layer_dome') {
            child.position.y = (child.userData.origY || child.position.y) + explodeOffsetRef.current * 4;
            if (!child.userData.origY) child.userData.origY = child.position.y;
          } else if (child.name === 'layer_finial') {
            child.position.y = (child.userData.origY || child.position.y) + explodeOffsetRef.current * 7;
            if (!child.userData.origY) child.userData.origY = child.position.y;
          } else if (child.name === 'layer_minarets') {
            const factor = child.position.x < 0 ? -1 : 1;
            child.position.x = (child.userData.origX || child.position.x) + factor * explodeOffsetRef.current * 2.5;
            if (!child.userData.origX) child.userData.origX = child.position.x;
          }
        });
      }

      // Dust particles motion
      if (particles) {
        particles.rotation.y += 0.001;
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!mount || !rendererRef.current || !cameraRef.current) return;
      cameraRef.current.aspect = mount.clientWidth / mount.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      domElem.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      domElem.removeEventListener('touchstart', handleTouchStart);
      domElem.removeEventListener('touchmove', handleTouchMove);
      domElem.removeEventListener('touchend', handleTouchEnd);
      if (rendererRef.current && rendererRef.current.domElement) {
        mount.removeChild(rendererRef.current.domElement);
      }
    };
  }, [monument, lightingMode, isAutoRotate, isWireframe, isExploded]);

  const handleResetView = () => {
    if (cameraRef.current) {
      cameraRef.current.position.set(0, 16, 38);
      cameraRef.current.lookAt(0, 6, 0);
    }
    if (groupRef.current) {
      groupRef.current.rotation.set(0, 0, 0);
    }
    setIsExploded(false);
  };

  const handleZoom = (amount: number) => {
    if (cameraRef.current) {
      cameraRef.current.position.z += amount;
      cameraRef.current.position.z = Math.max(18, Math.min(70, cameraRef.current.position.z));
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#07120e] text-[#fefae0] font-sans flex flex-col">
      {/* BACKGROUND MAP & LIGHTING GRADIENTS */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#d4af37]/30 via-transparent to-transparent" />
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `radial-gradient(rgba(212, 175, 55, 0.25) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* TOP FLOATING LIQUID GLASS NAVBAR */}
      <header className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between p-3 sm:px-6 rounded-2xl bg-[#0f231d]/60 border border-[#d4af37]/30 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#080c0e] border border-[#d4af37] flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-serif font-bold text-[#fefae0] tracking-wider uppercase">
                {monument.name}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#10b981]/20 border border-[#10b981]/40 text-[10px] font-mono text-[#10b981]">
                3D INTERACTIVE
              </span>
            </div>
            <p className="text-[11px] font-mono text-[#d4af37]/90">📍 {monument.location}</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Lighting Mode Selector */}
          <div className="hidden md:flex items-center gap-1 bg-[#080c0e]/80 border border-[#d4af37]/30 p-1 rounded-xl">
            {(['dawn', 'day', 'sunset', 'night'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setLightingMode(mode)}
                className={`px-2.5 py-1 rounded-lg uppercase text-[10px] font-mono transition-all cursor-pointer ${
                  lightingMode === mode
                    ? 'bg-[#d4af37] text-[#080c0e] font-bold shadow-[0_0_10px_rgba(212,175,55,0.5)]'
                    : 'text-[#fefae0]/70 hover:text-[#fefae0]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowHistoryOverlay(!showHistoryOverlay)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-serif font-bold transition-all cursor-pointer ${
              showHistoryOverlay
                ? 'bg-[#10b981] text-[#080c0e] border-[#10b981]'
                : 'bg-[#0f231d]/80 border-[#d4af37]/40 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#080c0e]'
            }`}
          >
            📖 EXPLORE HISTORY
          </button>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#080c0e]/80 border border-[#d4af37]/40 flex items-center justify-center text-[#fefae0] hover:bg-[#d4af37] hover:text-[#080c0e] transition-all cursor-pointer"
            title={t['exit3dViewer'] || 'Exit 3D Viewer'}
          >
            ✕
          </button>
        </div>
      </header>

      {/* 3D WEBGL CANVAS STAGE */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* FLOATING GLASS CARDS OVERLAY (AROUND THE 3D MODEL) */}
      <div className="absolute inset-0 pointer-events-none z-20 p-4 sm:p-6 flex flex-col justify-between pt-20 pb-24">
        {/* TOP CARDS ROW */}
        <div className="flex justify-between items-start gap-4">
          {/* LEFT: Quick Info Card */}
          <div className="pointer-events-auto max-w-xs p-4 rounded-2xl bg-[#0f231d]/60 border border-[#d4af37]/30 backdrop-blur-xl shadow-xl space-y-2 hidden sm:block animate-fade-in">
            <div className="text-[10px] font-mono text-[#d4af37] uppercase tracking-widest">{t['architecturalSnapshot'] || 'ARCHITECTURAL SNAPSHOT'}</div>
            <p className="text-xs text-[#fefae0]/90 leading-relaxed font-light">{monument.shortDescription}</p>
            <div className="pt-2 border-t border-[#d4af37]/20 flex justify-between text-[11px] font-mono">
              <span className="text-[#10b981]">{t['eraBadge'] || 'ERA'}: {monument.era}</span>
              <span className="text-[#d4af37]">{monument.builtCentury}</span>
            </div>
          </div>

          {/* RIGHT: Live Weather Card */}
          <div className="pointer-events-auto p-4 rounded-2xl bg-[#0f231d]/60 border border-[#d4af37]/30 backdrop-blur-xl shadow-xl flex items-center gap-4 text-xs font-mono animate-fade-in">
            <div className="text-3xl">☀️</div>
            <div>
              <div className="text-[10px] text-[#d4af37] uppercase tracking-wider">{t['liveWeatherAtSite'] || 'LIVE WEATHER'}</div>
              <div className="text-lg font-bold font-serif text-[#fefae0]">{weatherData.temp}°C • {weatherData.condition}</div>
              <div className="text-[10px] text-[#fefae0]/70">{t['humidity'] || 'Humidity'}: {weatherData.humidity}% • {t['windSpeed'] || 'Wind'}: {weatherData.windSpeed} km/h</div>
            </div>
          </div>
        </div>

        {/* BOTTOM CARDS ROW */}
        <div className="flex flex-wrap justify-between items-end gap-4">
          {/* LEFT: Best Month & Visiting Info */}
          <div className="pointer-events-auto p-4 rounded-2xl bg-[#0f231d]/60 border border-[#d4af37]/30 backdrop-blur-xl shadow-xl max-w-xs space-y-1.5 text-xs hidden md:block">
            <div className="text-[10px] font-mono text-[#10b981] uppercase tracking-wider">🗓️ {t['bestSeason'] || 'BEST SEASON'}</div>
            <div className="font-bold font-serif text-[#fefae0]">{monument.bestMonthsToVisit.slice(0, 3).join(', ')}</div>
            <p className="text-[11px] text-[#fefae0]/80 font-light">{monument.bestMonthsReason}</p>
          </div>

          {/* RIGHT: Ask Echo AI Quick Widget */}
          <div className="pointer-events-auto p-4 rounded-2xl bg-[#0f231d]/60 border border-[#d4af37]/30 backdrop-blur-xl shadow-xl max-w-sm w-full space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif font-bold text-[#fefae0] flex items-center gap-1.5">
                <span>🤖</span> ASK ECHO ABOUT {monument.name.toUpperCase()}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={activeEchoQuery}
                onChange={(e) => setActiveEchoQuery(e.target.value)}
                placeholder={`Ask history, ticket fees, secrets of ${monument.name}...`}
                className="flex-1 px-3 py-1.5 rounded-xl bg-[#080c0e]/80 border border-[#d4af37]/30 text-xs text-[#fefae0] placeholder-[#fefae0]/40 focus:outline-none focus:border-[#d4af37]"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && activeEchoQuery.trim() && onAskEcho) {
                    onAskEcho(activeEchoQuery);
                    setActiveEchoQuery('');
                  }
                }}
              />
              <button
                onClick={() => {
                  if (activeEchoQuery.trim() && onAskEcho) {
                    onAskEcho(activeEchoQuery);
                    setActiveEchoQuery('');
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-[#10b981] text-[#080c0e] font-bold text-xs hover:bg-[#fefae0] transition-colors cursor-pointer"
              >
                ASK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING LIQUID-GLASS 3D CONTROL BAR AT BOTTOM */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-2 p-2.5 rounded-2xl bg-[#0f231d]/75 border border-[#d4af37]/40 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] text-xs font-mono">
        <button
          onClick={() => setIsAutoRotate(!isAutoRotate)}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            isAutoRotate
              ? 'bg-[#10b981] text-[#080c0e] font-bold shadow-[0_0_12px_rgba(16,185,129,0.5)]'
              : 'bg-[#080c0e]/80 text-[#fefae0] border border-[#d4af37]/30 hover:bg-[#d4af37] hover:text-[#080c0e]'
          }`}
        >
          <span>↻</span>
          <span>{isAutoRotate ? 'AUTO ROTATE ON' : 'ROTATE OFF'}</span>
        </button>

        <button
          onClick={() => handleZoom(-5)}
          className="px-3 py-1.5 rounded-xl bg-[#080c0e]/80 border border-[#d4af37]/30 text-[#fefae0] hover:bg-[#d4af37] hover:text-[#080c0e] transition-all cursor-pointer"
          title={t['zoomIn'] || 'Zoom In'}
        >
          + ZOOM
        </button>

        <button
          onClick={() => handleZoom(5)}
          className="px-3 py-1.5 rounded-xl bg-[#080c0e]/80 border border-[#d4af37]/30 text-[#fefae0] hover:bg-[#d4af37] hover:text-[#080c0e] transition-all cursor-pointer"
          title={t['zoomOut'] || 'Zoom Out'}
        >
          − ZOOM
        </button>

        <button
          onClick={() => setIsExploded(!isExploded)}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            isExploded
              ? 'bg-[#d4af37] text-[#080c0e] font-bold shadow-[0_0_15px_rgba(212,175,55,0.6)]'
              : 'bg-[#080c0e]/80 border border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#080c0e]'
          }`}
          title={t['separateModelLayers'] || 'Separate model into architectural layers'}
        >
          <span>🏛️</span>
          <span>{t['exploreArchitecture'] || 'EXPLORE ARCHITECTURE'}</span>
        </button>

        <button
          onClick={() => setIsWireframe(!isWireframe)}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            isWireframe
              ? 'bg-[#d4af37] text-[#080c0e] font-bold'
              : 'bg-[#080c0e]/80 border border-[#d4af37]/30 text-[#fefae0] hover:bg-[#d4af37] hover:text-[#080c0e]'
          }`}
        >
          {isWireframe ? (t['wireframeLabel'] || 'WIREFRAME') : (t['solidLabel'] || 'SOLID')}
        </button>

        <button
          onClick={handleResetView}
          className="px-3 py-1.5 rounded-xl bg-[#080c0e]/80 border border-[#d4af37]/30 text-[#fefae0] hover:bg-[#10b981] hover:text-[#080c0e] transition-all cursor-pointer"
        >
          ⌂ {t['reset'] || 'RESET'}
        </button>

        <button
          onClick={toggleFullscreenMode}
          className="px-3 py-1.5 rounded-xl bg-[#080c0e]/80 border border-[#d4af37]/30 text-[#fefae0] hover:bg-[#d4af37] hover:text-[#080c0e] transition-all cursor-pointer"
        >
          ⛶ {t['fullscreen'] || 'FULLSCREEN'}
        </button>
      </div>

      {/* EXPANDED HISTORY SIDE DRAWER / OVERLAY */}
      {showHistoryOverlay && (
        <div className="absolute top-20 bottom-24 right-4 z-40 w-full max-w-md p-6 rounded-3xl bg-[#0f231d]/90 border border-[#d4af37]/50 backdrop-blur-2xl shadow-2xl overflow-y-auto space-y-6 text-xs animate-slide-in-right">
          <div className="flex justify-between items-center pb-3 border-b border-[#d4af37]/30">
            <h3 className="text-lg font-serif font-bold text-[#fefae0] uppercase tracking-wider flex items-center gap-2">
              <span>📖</span> {t['historicalRecord'] || 'HISTORICAL RECORD'}
            </h3>
            <button
              onClick={() => setShowHistoryOverlay(false)}
              className="w-7 h-7 rounded-full bg-[#080c0e] border border-[#d4af37]/40 text-[#fefae0] flex items-center justify-center hover:bg-[#d4af37] hover:text-[#080c0e]"
            >
              ✕
            </button>
          </div>

          {/* Full History */}
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-sm text-[#d4af37] uppercase">{t['historyAndOrigin'] || 'HISTORY & ORIGIN'}</h4>
            <p className="text-[#fefae0]/90 leading-relaxed font-light">{monument.fullHistory}</p>
          </div>

          {/* Architecture */}
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-sm text-[#10b981] uppercase">{t['architecturalTradition'] || 'ARCHITECTURAL TRADITION'}</h4>
            <p className="text-[#fefae0]/90 leading-relaxed font-light">{monument.architectureDetails}</p>
          </div>

          {/* Key Facts */}
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-sm text-[#d4af37] uppercase">{t['verifiedHeritageFacts'] || 'VERIFIED HERITAGE FACTS'}</h4>
            <ul className="space-y-1.5 list-disc pl-4 text-[#fefae0]/80">
              {monument.interestingFacts.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          </div>

          {/* Nearby Attractions */}
          <div className="space-y-2 pt-2 border-t border-[#d4af37]/20">
            <h4 className="font-serif font-bold text-xs text-[#10b981] uppercase">{t['nearbyHeritageSites'] || 'NEARBY HERITAGE SITES'}</h4>
            <div className="flex flex-wrap gap-1.5">
              {monument.nearbyAttractions.map((attr, idx) => (
                <span key={idx} className="px-2 py-1 rounded bg-[#080c0e] border border-[#d4af37]/30 text-[10px] text-[#fefae0]">
                  📍 {attr}
                </span>
              ))}
            </div>
          </div>

          {/* Quiz Action */}
          {onOpenQuiz && (
            <button
              onClick={() => {
                setShowHistoryOverlay(false);
                onOpenQuiz(monument);
              }}
              className="w-full py-3 rounded-xl bg-[#d4af37] text-[#080c0e] font-serif font-bold text-xs uppercase hover:bg-[#fefae0] transition-colors cursor-pointer shadow-lg"
            >
              🎯 TAKE HERITAGE QUIZ FOR {monument.name.toUpperCase()}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
