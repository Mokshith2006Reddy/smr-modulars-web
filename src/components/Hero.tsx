import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowDown, Layers, Compass, RotateCcw, SlidersHorizontal, Sparkles, X, ZoomIn, ZoomOut } from 'lucide-react';

interface HeroProps {
  onOpenAdvisor: () => void;
  onOpenQuote?: (defaultInterest?: string) => void;
}

type StudioMode = 'explorer' | 'tour' | 'layers';
type LightingMood = 'golden' | 'daylight' | 'evening';

interface ZoneLayout {
  name: string;
  meta: string;
  price: string;
  specs: string;
}

interface ZoneData {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badgePrice: string;
  area: string;
  finishHighlight: string;
  delivery: string;
  camPos: [number, number, number];
  camTarget: [number, number, number];
  worldPos: [number, number, number];
  layouts: ZoneLayout[];
}

const ZONES_DATA: ZoneData[] = [
  {
    id: 0,
    code: 'ZONE 01',
    title: 'MODULAR KITCHENS (FACTORY DIRECT)',
    shortTitle: 'Modular Kitchens',
    subtitle: 'BWR / Pure Gurjan Ply • Wired, Acrylic & Tandem',
    badgePrice: '₹1,350+/sqft',
    area: 'Official Rate Card',
    finishHighlight: 'Statuario Quartz • 10-Yr Warranty Baskets',
    delivery: '10-Yr Assurance',
    camPos: [-4.2, 3.3, 5.4],
    camTarget: [-3.8, 1.1, 0.2],
    worldPos: [-3.8, 1.8, 0.2],
    layouts: [
      {
        name: 'Tandem Baskets + Acrylic Finish',
        meta: 'Pure Gurjan / BWR • Heavy-Duty Tandem',
        price: '₹1,700 / sq.ft',
        specs: 'BWR/Pure Gurjan carcass with Tandem smooth-glide drawers, acrylic laminates, soft-close hinges, and 10-year warranty baskets.',
      },
      {
        name: 'Acrylic Laminate Modular Suite',
        meta: 'BWR Gurjan Ply • Soft-Close Channels',
        price: '₹1,550 / sq.ft',
        specs: 'High-gloss UV-resistant acrylic kitchen shutters paired with triple pullout, cutlery, cup & saucer stainless baskets.',
      },
      {
        name: 'Wired Baskets + 1MM Glossy Mica',
        meta: 'BWR Plywood • Essential Modular',
        price: '₹1,350 / sq.ft',
        specs: '1MM glossy mica laminate kitchen with BWR waterproof plywood and durable cutlery, plain, and partition wire baskets.',
      },
    ],
  },
  {
    id: 1,
    code: 'ZONE 02',
    title: 'WARDROBES, TV UNITS & STUDY',
    shortTitle: 'Wardrobes & TV',
    subtitle: 'MR Grade · BWR Gurjan · Pure Neem BWP',
    badgePrice: '₹1,100+/sqft',
    area: 'Option 01–03',
    finishHighlight: '19mm Mysore Ply • Soft-Close Hinges',
    delivery: 'Own Factory',
    camPos: [0.4, 3.2, 5.6],
    camTarget: [0.2, 1.2, -0.2],
    worldPos: [0.2, 1.8, -0.2],
    layouts: [
      {
        name: 'Option 03: Pure BWP Gurjan / Pure Neem',
        meta: 'Boiling-Water-Proof • 0.8mm Fabric Mica',
        price: '₹1,350 – ₹1,450 / sq.ft',
        specs: 'Pure BWP Gurjan plywood (₹1,350/sqft) or BWP with Pure Neem Gurjan Ply (₹1,450/sqft) with 10 years written plywood assurance.',
      },
      {
        name: 'Option 02: BWR Gurjan Plus',
        meta: '1MM Color Mica Outside • Soft Closer',
        price: '₹1,250 / sq.ft',
        specs: 'BWR Grade plywood from our Mysore unit with 0.8mm fabric inside, 1MM color mica outside, and soft-close box hinges & drawer channels.',
      },
      {
        name: 'Option 01: MR Grade Essential',
        meta: '19mm MR Plywood • Budget Friendly',
        price: '₹1,100 / sq.ft',
        specs: '19mm MR grade plywood for wardrobes, TV cabinets & study units with 1MM color laminate exterior and soft-closer hinges.',
      },
    ],
  },
  {
    id: 2,
    code: 'ZONE 03',
    title: 'LIVING ROOMS, POP CEILING & FULL HOME',
    shortTitle: 'Living & POP Suites',
    subtitle: 'Registered Architects • Fluted Louvers & Cove LED',
    badgePrice: '50+ Projects',
    area: 'Pan-India',
    finishHighlight: 'Fluted Timber • POP Ceiling • Turnkey',
    delivery: '15+ Yrs Exp',
    camPos: [4.5, 3.2, 5.4],
    camTarget: [4.1, 1.1, 0.2],
    worldPos: [4.1, 1.8, 0.2],
    layouts: [
      {
        name: 'Turnkey 3BHK Living, POP & TV Suite',
        meta: 'Architect-Planned • Mysore Factory Finish',
        price: 'Custom Quote',
        specs: 'Fluted timber entertainment wall, multi-level POP false ceiling with 3000K recessed cove glow, floating console & living storage.',
      },
      {
        name: 'Master Bedroom & Study Ensemble',
        meta: 'Upholstered Headboard • Wardrobe',
        price: 'From ₹1,100 / sq.ft',
        specs: 'Integrated wardrobe, study unit, floating side tables, and acoustic paneling crafted to millimeter tolerances.',
      },
      {
        name: 'Designer HDHMR Bathroom Vanities',
        meta: 'Moisture Resistant • Backlit Mirrors',
        price: 'Custom Quote',
        specs: 'Floating wood-finish vanity drawers topped with quartz/stone counters and concealed mirror storage.',
      },
    ],
  },
];

const TOUR_ROOMS = [
  {
    name: 'Modular Kitchen Showroom',
    hotspots: [
      {
        pos: [0, 1.05, -2.5] as [number, number, number],
        tag: 'COUNTERTOP & CARCASS',
        title: 'BWR / Pure Gurjan + Quartz',
        desc: 'Water-resistant kitchen structure built at our own Mysore unit with seamless quartz counter and 10-year written assurance.',
      },
      {
        pos: [-2.3, 2.2, -3.5] as [number, number, number],
        tag: 'LAMINATE FINISH',
        title: 'Acrylic & 1MM Glossy Mica',
        desc: 'Available in Wired Glossy (₹1,350/sqft), Acrylic Laminate (₹1,550/sqft), and Tandem Acrylic (₹1,700/sqft).',
      },
      {
        pos: [2.2, 0.85, -3.4] as [number, number, number],
        tag: 'BASKETS & HARDWARE',
        title: '10-Yr Warranty Baskets & Hinges',
        desc: 'Cutlery, cup & saucer, plate pullouts, and soft-close Tandem channels covered by a 10-year basket warranty.',
      },
    ],
  },
  {
    name: 'Walk-In & Sliding Wardrobe Suite',
    hotspots: [
      {
        pos: [-2.5, 2.0, -3.2] as [number, number, number],
        tag: 'SHUTTER FINISH',
        title: '1MM Color Mica & Fabric Interior',
        desc: '1MM outer color laminate paired with 0.8mm fabric laminate inside and bronze glass options.',
      },
      {
        pos: [0, 1.0, -2.1] as [number, number, number],
        tag: 'MODULAR ISLAND',
        title: 'Soft-Close Dresser & Organizers',
        desc: 'Dedicated jewelry drawers, trouser pullouts, and smooth soft-close box hinges.',
      },
      {
        pos: [2.5, 1.8, -3.0] as [number, number, number],
        tag: 'PLYWOOD CORE',
        title: 'Mysore Own Factory Plywood',
        desc: 'Technology equal to Century — we supply ply to Austin & Century, backed by 10-year written assurance.',
      },
    ],
  },
  {
    name: 'Living Room, TV Unit & POP Ceiling',
    hotspots: [
      {
        pos: [0, 1.85, -3.8] as [number, number, number],
        tag: 'FEATURE WALL',
        title: 'Marble & Laminate Entertainment Wall',
        desc: 'Full-height designer TV panel with concealed wiring ducts and warm cove LED backlights.',
      },
      {
        pos: [-2.8, 1.9, -3.6] as [number, number, number],
        tag: 'WOOD LOUVERS',
        title: 'Factory Edge-Banded Fluted Timber',
        desc: 'Precision-finished vertical timber flutes custom fitted by certified and registered architects.',
      },
      {
        pos: [0, 0.65, -3.5] as [number, number, number],
        tag: 'CEILING & LIGHTING',
        title: 'Sculpted POP Ceiling + Console',
        desc: 'Multi-level Plaster of Paris ceiling with 3000K architectural lighting and floating media credenza.',
      },
    ],
  },
  {
    name: 'Whole Home Turnkey Interior Suite',
    hotspots: [
      {
        pos: [-2.55, 1.45, -2.5] as [number, number, number],
        tag: 'KITCHEN & DINING BAY',
        title: 'Modular Kitchen & Countertop',
        desc: 'BWR / Pure Gurjan waterproof kitchen paired with SS baskets & Tandem soft-close (₹1,350–₹1,700/sqft).',
      },
      {
        pos: [0, 1.95, -3.7] as [number, number, number],
        tag: 'LIVING & POP CEILING',
        title: 'Full Living, TV Unit & POP Cove',
        desc: 'Architect-planned fluted timber wall, sculpted POP ceiling lighting, and custom TV console.',
      },
      {
        pos: [2.55, 1.6, -2.45] as [number, number, number],
        tag: 'WARDROBE & BEDROOM',
        title: 'Wardrobes, Study & Master Suite',
        desc: '19mm MR, BWR & Pure Neem BWP factory plywood (₹1,100–₹1,450/sqft) with 10-year written assurance.',
      },
    ],
  },
];

const CABINET_FINISHES = [
  { id: 'walnut', label: 'Satin Walnut', hex: 0x5c4332, swatch: '#5C4332' },
  { id: 'teak', label: 'Honey Teak', hex: 0x8e5d33, swatch: '#8E5D33' },
  { id: 'espresso', label: 'Matte Espresso', hex: 0x2d2420, swatch: '#2D2420' },
  { id: 'cashmere', label: 'Cashmere Sand', hex: 0xd6cab8, swatch: '#D6CAB8' },
] as const;

const WALL_TONES = [
  { id: 'alabaster', label: 'Warm Alabaster', hex: 0xf3ede2, swatch: '#F3EDE2' },
  { id: 'champagne', label: 'Champagne Cream', hex: 0xeae0cf, swatch: '#EAE0CF' },
  { id: 'sage', label: 'Soft Sage', hex: 0xdbe2d8, swatch: '#DBE2D8' },
  { id: 'slate', label: 'Dusk Slate', hex: 0x2b323e, swatch: '#2B323E' },
] as const;

const MARBLE_TONES = [
  { id: 'carrara', label: 'Carrara White', hex: 0xffffff, swatch: '#F9F8F6' },
  { id: 'travertine', label: 'Warm Travertine', hex: 0xe7dcc6, swatch: '#E7DCC6' },
  { id: 'nero', label: 'Charcoal Nero', hex: 0x2a2e36, swatch: '#2A2E36' },
] as const;

const PLY_PACKAGES = [
  'MR Grade (₹1,100/sqft)',
  'BWR Gurjan (₹1,250/sqft)',
  'Pure BWP (₹1,350–₹1,450/sqft)',
] as const;

const LAYER_ITEMS = [
  {
    tag: '01 / Surface Finish',
    title: 'Acrylic & 1MM Mica Laminates',
  },
  {
    tag: '02 / Inner Lining',
    title: '0.8mm Fabric Laminate & PUR Edge Sealing',
  },
  {
    tag: '03 / Mysore Factory Core',
    title: 'Pure BWP Gurjan / Pure Neem Plywood',
  },
  {
    tag: '04 / Soft-Close Hardware',
    title: 'Tandem Baskets & Box Hinges (10-Yr Warranty)',
  },
];

function createMarbleTexture(baseHex = '#ECEAE4', veinHex = '#9E9A90') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = veinHex;
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.lineWidth = Math.random() * 2.5 + 0.5;
      ctx.globalAlpha = Math.random() * 0.25 + 0.08;
      let x = Math.random() * 512;
      let y = 0;
      ctx.moveTo(x, y);
      for (let s = 0; s < 10; s++) {
        x += (Math.random() - 0.5) * 90;
        y += 55;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createWoodPlyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#5C3D28';
    ctx.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? 'rgba(212,168,83,0.16)' : 'rgba(20,10,5,0.22)';
      ctx.fillRect(0, y, 512, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function Hero({ onOpenAdvisor, onOpenQuote }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hotspotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverCardRef = useRef<HTMLDivElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);
  const scrollPhotoARef = useRef<HTMLImageElement>(null);
  const scrollPhotoBRef = useRef<HTMLImageElement>(null);

  const [mode, setMode] = useState<StudioMode>('explorer');
  const [scrolledPastHero, setScrolledPastHero] = useState<boolean>(false);
  const [activeZoneIndex, setActiveZoneIndex] = useState<number | null>(null);
  const [hoveredZoneIndex, setHoveredZoneIndex] = useState<number | null>(null);
  const [activeLayoutIndex, setActiveLayoutIndex] = useState<number>(0);
  const [tourRoom, setTourRoom] = useState<number>(0);
  const [lightingMood, setLightingMood] = useState<LightingMood>('golden');
  const [explodePct, setExplodePct] = useState<number>(75);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState<number>(0);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState<number | null>(null);
  const [hotspotAnchor, setHotspotAnchor] = useState<{ left: number; top: number }>({ left: 100, top: 150 });
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [tourFov, setTourFov] = useState<number>(74);
  const [explorerZoom, setExplorerZoom] = useState<number>(1.0);
  const [finishEditorOpen, setFinishEditorOpen] = useState<boolean>(false);
  const [cabinetId, setCabinetId] = useState<string>('walnut');
  const [wallId, setWallId] = useState<string>('alabaster');
  const [marbleId, setMarbleId] = useState<string>('carrara');
  const [plyPackage, setPlyPackage] = useState<string>(PLY_PACKAGES[1]);

  const stateRef = useRef({
    mode: 'explorer' as StudioMode,
    activeZoneIndex: null as number | null,
    hoveredZoneIndex: null as number | null,
    tourRoom: 0,
    explodeFactor: 0.75,
    selectedLayerIdx: 0,
    tourFov: 74,
    explorerZoom: 1.0,
  });

  stateRef.current = {
    mode,
    activeZoneIndex,
    hoveredZoneIndex,
    tourRoom,
    explodeFactor: explodePct / 100,
    selectedLayerIdx,
    tourFov,
    explorerZoom,
  };

  const lightsRef = useRef<{
    tourAmbient?: THREE.AmbientLight;
    tourSun?: THREE.DirectionalLight;
    tourWarm?: THREE.PointLight;
    matteDarkMat?: THREE.MeshStandardMaterial;
    wallMat?: THREE.MeshStandardMaterial;
    marbleTopMat?: THREE.MeshStandardMaterial;
    tourRoomGroups: THREE.Group[];
    explorerGroup?: THREE.Group;
    tourGroup?: THREE.Group;
    layersGroup?: THREE.Group;
    layerMeshes: THREE.Mesh[];
    targetCamPos: THREE.Vector3;
    targetLookAt: THREE.Vector3;
    targetTourLon: number;
    targetTourLat: number;
    tourLon: number;
    tourLat: number;
    camera?: THREE.PerspectiveCamera;
  }>({
    tourRoomGroups: [],
    layerMeshes: [],
    targetCamPos: new THREE.Vector3(0, 4.6, 11.2),
    targetLookAt: new THREE.Vector3(0, 1.1, 0),
    targetTourLon: 0,
    targetTourLat: 0,
    tourLon: 0,
    tourLat: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;

    const scene = new THREE.Scene();
    renderer.setClearColor(0x000000, 0);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 4.6, 11.2);
    lightsRef.current.camera = camera;

    renderer.setPixelRatio(1);
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    const marbleTex = createMarbleTexture('#F2ECE1', '#D6CCB8');
    const whiteMarbleTex = createMarbleTexture('#FFFFFF', '#E2DDD2');
    const darkFloorTex = createMarbleTexture('#EBE3D5', '#CFC5B2');
    const woodTex = createWoodPlyTexture();

    const matteDarkMat = new THREE.MeshStandardMaterial({ color: 0x5c4332, roughness: 0.48, metalness: 0.15 });
    lightsRef.current.matteDarkMat = matteDarkMat;
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc9973e,
      emissive: 0x362408,
      roughness: 0.24,
      metalness: 0.8,
    });
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xffe4a0 });
    const marbleTopMat = new THREE.MeshStandardMaterial({ map: whiteMarbleTex, roughness: 0.2, metalness: 0.08 });
    lightsRef.current.marbleTopMat = marbleTopMat;
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.5 });
    const bronzeGlassMat = new THREE.MeshStandardMaterial({
      color: 0x8f6b47,
      transparent: true,
      opacity: 0.45,
      roughness: 0.16,
      metalness: 0.25,
    });

    // --- 1. Explorer Scene ---
    const explorerGroup = new THREE.Group();
    scene.add(explorerGroup);
    lightsRef.current.explorerGroup = explorerGroup;

    explorerGroup.add(new THREE.AmbientLight(0xfff8ed, 1.45));
    explorerGroup.add(new THREE.HemisphereLight(0xffffff, 0xe8dcc8, 0.85));
    const dirLight = new THREE.DirectionalLight(0xfff3d6, 1.65);
    dirLight.position.set(8, 12, 8);
    explorerGroup.add(dirLight);
    const fillLight = new THREE.PointLight(0xd4a853, 1.35, 28);
    fillLight.position.set(1.5, 4.2, 4.8);
    explorerGroup.add(fillLight);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(13.2, 0.14, 5.2),
      new THREE.MeshStandardMaterial({
        map: marbleTex,
        transparent: true,
        opacity: 0.44,
        roughness: 0.2,
        metalness: 0.1,
      })
    );
    plinth.position.set(0, -0.07, 0);
    explorerGroup.add(plinth);

    const plinthEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(13.24, 0.16, 5.24)),
      new THREE.LineBasicMaterial({ color: 0xb8862d, transparent: true, opacity: 0.78 })
    );
    plinthEdge.position.copy(plinth.position);
    explorerGroup.add(plinthEdge);

    // Subtle open architectural wireframe CAD backdrop ribs & orbital brass rings (no opaque solid slabs)
    const archFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(13.0, 3.1, 0.08)),
      new THREE.LineBasicMaterial({ color: 0xb8862d, transparent: true, opacity: 0.28 })
    );
    archFrame.position.set(0, 1.55, -2.35);
    explorerGroup.add(archFrame);

    const orbitalRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.032, 8, 64),
      goldMat
    );
    orbitalRingOuter.rotation.x = Math.PI / 2.35;
    orbitalRingOuter.position.set(0.4, 2.2, -0.4);
    explorerGroup.add(orbitalRingOuter);

    const orbitalRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.024, 8, 56),
      new THREE.MeshStandardMaterial({ color: 0x059669, emissive: 0x064e3b, metalness: 0.7, roughness: 0.25 })
    );
    orbitalRingInner.rotation.x = -Math.PI / 2.8;
    orbitalRingInner.position.set(0.4, 2.2, -0.4);
    explorerGroup.add(orbitalRingInner);

    // Zone 0 Kitchen (Sculptural Waterfall Island + Circular Brass Chandelier Ring)
    const kitchenGrp = new THREE.Group();
    kitchenGrp.position.set(-4.0, 0, 0);
    explorerGroup.add(kitchenGrp);
    const kFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.5, 2.6, 0.75)),
      new THREE.LineBasicMaterial({ color: 0xb8862d, transparent: true, opacity: 0.35 })
    );
    kFrame.position.set(0, 1.3, -1.85);
    kitchenGrp.add(kFrame);
    const kBase = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.85, 0.75), woodMat);
    kBase.position.set(0, 0.425, -1.85);
    kitchenGrp.add(kBase);
    const kTop = new THREE.Mesh(new THREE.BoxGeometry(3.58, 0.09, 0.82), marbleTopMat);
    kTop.position.set(0, 0.88, -1.85);
    kitchenGrp.add(kTop);
    const kLed = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.05, 0.06), ledMat);
    kLed.position.set(0, 1.85, -1.9);
    kitchenGrp.add(kLed);
    const islandBase = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 1.0), matteDarkMat);
    islandBase.position.set(0, 0.425, 0.35);
    kitchenGrp.add(islandBase);
    const islandTop = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.1, 1.15), marbleTopMat);
    islandTop.position.set(0, 0.9, 0.35);
    kitchenGrp.add(islandTop);
    const pendant = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.035, 14, 60), goldMat);
    pendant.rotation.x = Math.PI / 2;
    pendant.position.set(0, 2.45, 0.35);
    kitchenGrp.add(pendant);

    // Zone 1 Wardrobes (Airy Glass Vitrine Showcase + Gold Frame + Vanity Console)
    const wardGrp = new THREE.Group();
    wardGrp.position.set(0.05, 0, 0);
    explorerGroup.add(wardGrp);
    const wFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.55, 2.72, 0.68)),
      new THREE.LineBasicMaterial({ color: 0xb8862d, transparent: true, opacity: 0.48 })
    );
    wFrame.position.set(0, 1.36, -1.9);
    wardGrp.add(wFrame);
    for (let i = -1.2; i <= 1.2; i += 0.8) {
      const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(0.74, 2.55, 0.04), bronzeGlassMat);
      glassDoor.position.set(i, 1.35, -1.55);
      wardGrp.add(glassDoor);
      const vLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.45, 0.03), ledMat);
      vLed.position.set(i - 0.35, 1.35, -1.62);
      wardGrp.add(vLed);
    }
    const jIsland = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.82, 0.85), woodMat);
    jIsland.position.set(0, 0.41, 0.3);
    wardGrp.add(jIsland);
    const jTop = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.07, 0.9), marbleTopMat);
    jTop.position.set(0, 0.85, 0.3);
    wardGrp.add(jTop);

    // Zone 2 Living & TV (Warm Boucle Cream Sofa + Fluted Oak Slats + Floating Console)
    const livingGrp = new THREE.Group();
    livingGrp.position.set(4.1, 0, 0);
    explorerGroup.add(livingGrp);
    const tvMarble = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.4, 0.08), marbleTopMat);
    tvMarble.position.set(0, 1.4, -2.2);
    livingGrp.add(tvMarble);
    for (let s = 0; s < 5; s++) {
      const slatL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.55, 0.12), woodMat);
      slatL.position.set(-1.6 + s * 0.13, 1.42, -2.18);
      livingGrp.add(slatL);
      const slatR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.55, 0.12), woodMat);
      slatR.position.set(1.15 + s * 0.13, 1.42, -2.18);
      livingGrp.add(slatR);
    }
    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.88, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.12, metalness: 0.8 })
    );
    tvScreen.position.set(0, 1.52, -2.12);
    livingGrp.add(tvScreen);
    const consoleUnit = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.5), woodMat);
    consoleUnit.position.set(0, 0.45, -1.95);
    livingGrp.add(consoleUnit);
    const consoleLed = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.035, 0.045), ledMat);
    consoleLed.position.set(0, 0.27, -1.9);
    livingGrp.add(consoleLed);
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.72 });
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.42, 0.94), sofaMat);
    sofaBase.position.set(0, 0.24, 1.15);
    livingGrp.add(sofaBase);
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.62, 0.24), sofaMat);
    sofaBack.position.set(0, 0.55, 1.52);
    livingGrp.add(sofaBack);
    const coffeeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 36), marbleTopMat);
    coffeeTable.position.set(0, 0.28, 0.18);
    livingGrp.add(coffeeTable);
    const coffeeTablePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.24, 24), goldMat);
    coffeeTablePedestal.position.set(0, 0.12, 0.18);
    livingGrp.add(coffeeTablePedestal);

    const zoneSpotlights: THREE.PointLight[] = [];
    const zoneHighlightFrames: THREE.LineSegments[] = [];
    [-4.0, 0.05, 4.1].forEach((zx) => {
      const spot = new THREE.PointLight(0xffd27d, 1.15, 7.5);
      spot.position.set(zx, 2.8, 0.5);
      explorerGroup.add(spot);
      zoneSpotlights.push(spot);

      const frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(3.8, 0.04, 4.6)),
        new THREE.LineBasicMaterial({ color: 0xb8862d, transparent: true, opacity: 0 })
      );
      frame.position.set(zx, 0.02, 0);
      explorerGroup.add(frame);
      zoneHighlightFrames.push(frame);
    });

    const pCount = 120;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 1] = Math.random() * 7;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const dustParticles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xb8862d, size: 0.06, transparent: true, opacity: 0.65 })
    );
    explorerGroup.add(dustParticles);

    // --- 2. 360° Interior Tour Scene ---
    const tourGroup = new THREE.Group();
    tourGroup.visible = false;
    scene.add(tourGroup);
    lightsRef.current.tourGroup = tourGroup;

    const tourAmbient = new THREE.AmbientLight(0xffe0b2, 0.65);
    tourGroup.add(tourAmbient);
    lightsRef.current.tourAmbient = tourAmbient;

    const tourSun = new THREE.DirectionalLight(0xff9e44, 1.35);
    tourSun.position.set(5, 6, 4);
    tourGroup.add(tourSun);
    lightsRef.current.tourSun = tourSun;

    const tourWarm = new THREE.PointLight(0xffd27d, 1.4, 14);
    tourWarm.position.set(0, 2.8, -1.5);
    tourGroup.add(tourWarm);
    lightsRef.current.tourWarm = tourWarm;

    const floorMat = new THREE.MeshStandardMaterial({ map: darkFloorTex, roughness: 0.28, metalness: 0.1 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf3ede2, roughness: 0.8 });
    lightsRef.current.wallMat = wallMat;

    function createRoomShell() {
      const g = new THREE.Group();
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), floorMat);
      floor.rotation.x = -Math.PI / 2;
      g.add(floor);
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), wallMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.y = 3.6;
      g.add(ceil);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.6), wallMat);
      back.position.set(0, 1.8, -4.5);
      g.add(back);
      const left = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.6), wallMat);
      left.rotation.y = Math.PI / 2;
      left.position.set(-4.5, 1.8, 0);
      g.add(left);
      const right = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.6), wallMat);
      right.rotation.y = -Math.PI / 2;
      right.position.set(4.5, 1.8, 0);
      g.add(right);
      const windowGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(9.2, 3.2),
        new THREE.MeshBasicMaterial({ color: 0xfff8eb })
      );
      windowGlow.rotation.y = Math.PI;
      windowGlow.position.set(0, 1.8, 4.5);
      g.add(windowGlow);
      const cove = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(8.2, 0.05, 8.2)),
        new THREE.LineBasicMaterial({ color: 0xffd27d })
      );
      cove.position.y = 3.52;
      g.add(cove);
      return g;
    }

    const r0 = createRoomShell();
    const r0Base = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.9, 0.9), matteDarkMat);
    r0Base.position.set(0, 0.45, -3.9);
    r0.add(r0Base);
    const r0Top = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.08, 0.95), marbleTopMat);
    r0Top.position.set(0, 0.94, -3.9);
    r0.add(r0Top);
    const r0Upper = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.0, 0.55), matteDarkMat);
    r0Upper.position.set(0, 2.45, -4.1);
    r0.add(r0Upper);
    const r0Led = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.05, 0.06), ledMat);
    r0Led.position.set(0, 1.92, -3.95);
    r0.add(r0Led);
    const r0Island = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.92, 1.2), matteDarkMat);
    r0Island.position.set(0, 0.46, -2.1);
    r0.add(r0Island);
    const r0IslandTop = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.1, 1.32), marbleTopMat);
    r0IslandTop.position.set(0, 0.97, -2.1);
    r0.add(r0IslandTop);

    const r1 = createRoomShell();
    for (let x = -3.0; x <= 3.0; x += 1.5) {
      const unit = new THREE.Mesh(new THREE.BoxGeometry(1.42, 3.1, 0.75), matteDarkMat);
      unit.position.set(x, 1.55, -3.9);
      r1.add(unit);
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.95, 0.05), bronzeGlassMat);
      door.position.set(x, 1.55, -3.5);
      r1.add(door);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.9, 0.04), ledMat);
      strip.position.set(x - 0.65, 1.55, -3.55);
      r1.add(strip);
    }
    const r1Island = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 1.1), matteDarkMat);
    r1Island.position.set(0, 0.45, -1.9);
    r1.add(r1Island);
    const r1Top = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 1.16), goldMat);
    r1Top.position.set(0, 0.94, -1.9);
    r1.add(r1Top);
    r1.visible = false;

    const r2 = createRoomShell();
    const r2Marble = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.2, 0.12), marbleTopMat);
    r2Marble.position.set(0, 1.7, -4.35);
    r2.add(r2Marble);
    for (let i = 0; i < 8; i++) {
      const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.3, 0.16), woodMat);
      l1.position.set(-3.8 + i * 0.22, 1.7, -4.3);
      r2.add(l1);
      const l2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.3, 0.16), woodMat);
      l2.position.set(2.2 + i * 0.22, 1.7, -4.3);
      r2.add(l2);
    }
    const r2TV = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 1.35, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.1, metalness: 0.85 })
    );
    r2TV.position.set(0, 1.85, -4.22);
    r2.add(r2TV);
    const r2Console = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 0.65), matteDarkMat);
    r2Console.position.set(0, 0.55, -3.95);
    r2.add(r2Console);
    const r2Led = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.04, 0.05), ledMat);
    r2Led.position.set(0, 0.3, -3.85);
    r2.add(r2Led);
    r2.visible = false;

    // Room 3: Whole Home Turnkey Interior Suite (Left Kitchen + Back Living/POP + Right Wardrobe + Dining/Lounge)
    const r3 = createRoomShell();
    // Back Feature TV Wall + Fluted Louvers + Floating Console
    const r3Marble = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.0, 0.1), marbleTopMat);
    r3Marble.position.set(0, 1.65, -4.35);
    r3.add(r3Marble);
    for (let s = 0; s < 5; s++) {
      const sl1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.0, 0.14), woodMat);
      sl1.position.set(-2.3 + s * 0.18, 1.65, -4.3);
      r3.add(sl1);
      const sl2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.0, 0.14), woodMat);
      sl2.position.set(1.6 + s * 0.18, 1.65, -4.3);
      r3.add(sl2);
    }
    const r3TV = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 1.12, 0.07),
      new THREE.MeshStandardMaterial({ color: 0x0b0f17, roughness: 0.12, metalness: 0.85 })
    );
    r3TV.position.set(0, 1.85, -4.23);
    r3.add(r3TV);
    const r3Console = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.38, 0.55), matteDarkMat);
    r3Console.position.set(0, 0.45, -4.02);
    r3.add(r3Console);
    const r3ConsoleLed = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.035, 0.045), ledMat);
    r3ConsoleLed.position.set(0, 0.24, -3.95);
    r3.add(r3ConsoleLed);

    // Left Wall: Modular Kitchen Bay
    const r3KitchenBase = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.88, 4.2), matteDarkMat);
    r3KitchenBase.position.set(-3.9, 0.44, -1.8);
    r3.add(r3KitchenBase);
    const r3KitchenTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 4.28), marbleTopMat);
    r3KitchenTop.position.set(-3.9, 0.92, -1.8);
    r3.add(r3KitchenTop);
    const r3KitchenUpper = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.95, 4.2), matteDarkMat);
    r3KitchenUpper.position.set(-4.1, 2.35, -1.8);
    r3.add(r3KitchenUpper);
    const r3KitchenLed = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 4.05), ledMat);
    r3KitchenLed.position.set(-3.9, 1.84, -1.8);
    r3.add(r3KitchenLed);

    // Right Wall: Floor-to-Ceiling Walk-In Wardrobe & Study Unit
    for (let z = -3.4; z <= -0.2; z += 1.06) {
      const r3WUnit = new THREE.Mesh(new THREE.BoxGeometry(0.7, 3.05, 1.0), matteDarkMat);
      r3WUnit.position.set(3.95, 1.525, z);
      r3.add(r3WUnit);
      const r3WDoor = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.9, 0.94), bronzeGlassMat);
      r3WDoor.position.set(3.58, 1.525, z);
      r3.add(r3WDoor);
      const r3WLed = new THREE.Mesh(new THREE.BoxGeometry(0.035, 2.8, 0.035), ledMat);
      r3WLed.position.set(3.62, 1.525, z - 0.44);
      r3.add(r3WLed);
    }

    // Center: Open-Plan Breakfast Island + Cream Boucle Sofa + Brass Halo Chandelier
    const r3Island = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.88, 0.95), matteDarkMat);
    r3Island.position.set(-1.35, 0.44, -1.75);
    r3.add(r3Island);
    const r3IslandTop = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.09, 1.06), marbleTopMat);
    r3IslandTop.position.set(-1.35, 0.92, -1.75);
    r3.add(r3IslandTop);
    const r3Sofa = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.44, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.72 })
    );
    r3Sofa.position.set(1.25, 0.22, -1.55);
    r3.add(r3Sofa);
    const r3Chandelier = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 10, 48), goldMat);
    r3Chandelier.rotation.x = Math.PI / 2;
    r3Chandelier.position.set(0, 3.05, -2.0);
    r3.add(r3Chandelier);
    r3.visible = false;

    lightsRef.current.tourRoomGroups = [r0, r1, r2, r3];
    tourGroup.add(r0, r1, r2, r3);

    // --- 3. Material Layers Scene ---
    const layersGroup = new THREE.Group();
    layersGroup.position.set(1.6, 0.2, 0);
    layersGroup.visible = false;
    scene.add(layersGroup);
    lightsRef.current.layersGroup = layersGroup;

    layersGroup.add(new THREE.AmbientLight(0x94a3b8, 0.65));
    const lKey = new THREE.DirectionalLight(0xffe4b5, 1.2);
    lKey.position.set(5, 8, 6);
    layersGroup.add(lKey);
    const lRim = new THREE.PointLight(0xd4a853, 1.4, 15);
    lRim.position.set(-4, 2, 4);
    layersGroup.add(lRim);

    const layerSpecs = [
      { y: 1.5, h: 0.14, color: 0x181e29, metalness: 0.2, roughness: 0.35 },
      { y: 0.5, h: 0.1, color: 0xd4a853, metalness: 0.85, roughness: 0.2 },
      { y: -0.5, h: 0.34, map: woodTex, metalness: 0.05, roughness: 0.65 },
      { y: -1.5, h: 0.18, color: 0x64748b, metalness: 0.9, roughness: 0.25 },
    ];
    const layerMeshes: THREE.Mesh[] = [];
    layerSpecs.forEach((spec, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color ?? 0xffffff,
        map: spec.map ?? null,
        metalness: spec.metalness,
        roughness: spec.roughness,
      });
      const geo = idx === 3 ? new THREE.BoxGeometry(2.8, spec.h, 2.2) : new THREE.BoxGeometry(3.4, spec.h, 2.6);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.baseY = spec.y;
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0xd4a853, transparent: true, opacity: idx === 0 ? 0.9 : 0.25 })
      );
      mesh.add(edge);
      mesh.userData.edge = edge;
      layersGroup.add(mesh);
      layerMeshes.push(mesh);
    });
    lightsRef.current.layerMeshes = layerMeshes;

    const currentLookAt = new THREE.Vector3(0, 1.1, 0);
    const mouseNDC = { x: 0, y: 0 };
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    const perfCache = {
      vw: window.innerWidth,
      vh: window.innerHeight,
      heroH: container.clientHeight || window.innerHeight,
      maxScroll: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      sy: window.scrollY,
      ratio: 0,
      pastHero: false,
    };

    const syncScrollMetrics = () => {
      perfCache.heroH = container.clientHeight || window.innerHeight;
      perfCache.maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const handleResize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      perfCache.vw = nw;
      perfCache.vh = nh;
      syncScrollMetrics();
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    const handleScroll = () => {
      const sy = window.scrollY;
      perfCache.sy = sy;
      if (perfCache.maxScroll < 10) syncScrollMetrics();
      const ratio = Math.min(1, Math.max(0, sy / perfCache.maxScroll));
      perfCache.ratio = ratio;
      const past = sy > perfCache.heroH * 0.92;
      if (perfCache.pastHero !== past) {
        perfCache.pastHero = past;
        setScrolledPastHero(past);
      }
      if (gridBgRef.current) {
        gridBgRef.current.style.transform = `translate3d(0, ${-(sy * 0.18) % 88}px, 0)`;
      }
      const shiftPct = -(ratio * 7).toFixed(3);
      if (scrollPhotoARef.current) {
        scrollPhotoARef.current.style.transform = `translate3d(0, ${shiftPct}%, 0)`;
        scrollPhotoARef.current.style.opacity = String(Math.max(0.15, 0.88 - ratio * 0.85));
      }
      if (scrollPhotoBRef.current) {
        scrollPhotoBRef.current.style.transform = `translate3d(0, ${shiftPct}%, 0)`;
        scrollPhotoBRef.current.style.opacity = String(Math.min(0.84, ratio * 1.1));
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseNDC.x = (e.clientX / perfCache.vw) * 2 - 1;
      mouseNDC.y = -(e.clientY / perfCache.vh) * 2 + 1;
      if (isDragging && stateRef.current.mode === 'tour') {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        lightsRef.current.targetTourLon -= dx * 0.22;
        lightsRef.current.targetTourLat = Math.max(-35, Math.min(35, lightsRef.current.targetTourLat + dy * 0.18));
        prevPointer = { x: e.clientX, y: e.clientY };
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
      if (stateRef.current.mode === 'tour') setActiveHotspotIdx(null);
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevPointer = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        if (stateRef.current.mode === 'tour') setActiveHotspotIdx(null);
      } else if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        lastPinchDist = Math.hypot(dx, dy);
      }
    };

    let lastPinchDist = 0;

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && lastPinchDist > 0) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const delta = dist - lastPinchDist;
        lastPinchDist = dist;
        if (stateRef.current.mode === 'tour') {
          setTourFov((prev) => Math.max(38, Math.min(98, prev - delta * 0.18)));
        } else {
          setExplorerZoom((prev) => Math.max(0.6, Math.min(1.75, Number((prev - delta * 0.003).toFixed(2)))));
        }
        return;
      }
      if (isDragging && e.touches.length === 1 && stateRef.current.mode === 'tour') {
        const dx = e.touches[0].clientX - prevPointer.x;
        const dy = e.touches[0].clientY - prevPointer.y;
        lightsRef.current.targetTourLon -= dx * 0.28;
        lightsRef.current.targetTourLat = Math.max(-35, Math.min(35, lightsRef.current.targetTourLat + dy * 0.22));
        prevPointer = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey || perfCache.pastHero) return;
      e.preventDefault();
      if (stateRef.current.mode === 'tour') {
        setTourFov((prev) => Math.max(38, Math.min(98, prev + (e.deltaY > 0 ? 5 : -5))));
      } else {
        setExplorerZoom((prev) =>
          Math.max(0.6, Math.min(1.75, Number((prev + (e.deltaY > 0 ? 0.08 : -0.08)).toFixed(2))))
        );
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onMouseUp);
    const resizeObserver = new ResizeObserver(() => {
      syncScrollMetrics();
      handleScroll();
    });
    resizeObserver.observe(document.body);
    handleScroll();

    const clock = new THREE.Clock();
    let rafId = 0;
    let isHeroInView = true;
    const explorerDesiredPos = new THREE.Vector3();
    const tourLookTarget = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    const hsPosVec = new THREE.Vector3();

    const heroObserver = new IntersectionObserver(
      (entries) => {
        isHeroInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    heroObserver.observe(container);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isHeroInView) return;
      const t = clock.getElapsedTime();
      const st = stateRef.current;

      orbitalRingOuter.rotation.z = t * 0.12;
      orbitalRingOuter.rotation.y = t * 0.07;
      orbitalRingInner.rotation.z = -t * 0.15;
      orbitalRingInner.rotation.y = -t * 0.08;
      pendant.position.y = 2.45 + Math.sin(t * 1.3) * 0.05;

      const desiredFov = st.mode === 'tour' ? st.tourFov : 45;
      if (Math.abs(camera.fov - desiredFov) > 0.08) {
        camera.fov += (desiredFov - camera.fov) * 0.14;
        camera.updateProjectionMatrix();
      }

      explorerGroup.visible = st.mode === 'explorer';
      tourGroup.visible = st.mode === 'tour';
      layersGroup.visible = st.mode === 'layers';

      if (st.mode === 'explorer') {
        const px = st.activeZoneIndex === null ? mouseNDC.x * 0.55 : 0;
        const py = st.activeZoneIndex === null ? mouseNDC.y * 0.3 : 0;
        explorerDesiredPos
          .copy(lightsRef.current.targetCamPos)
          .sub(lightsRef.current.targetLookAt)
          .multiplyScalar(st.explorerZoom)
          .add(lightsRef.current.targetLookAt);
        explorerDesiredPos.x += px;
        explorerDesiredPos.y += py;
        camera.position.lerp(explorerDesiredPos, 0.06);
        currentLookAt.lerp(lightsRef.current.targetLookAt, 0.06);
        camera.lookAt(currentLookAt);

        const focusIdx = st.activeZoneIndex !== null ? st.activeZoneIndex : st.hoveredZoneIndex;
        zoneSpotlights.forEach((spot, i) => {
          const targetInt = focusIdx === i ? 2.5 : focusIdx === null ? 1.15 : 0.45;
          spot.intensity += (targetInt - spot.intensity) * 0.08;
        });
        zoneHighlightFrames.forEach((frame, i) => {
          const mat = frame.material as THREE.LineBasicMaterial;
          const targetOp = focusIdx === i ? 0.85 : 0;
          mat.opacity += (targetOp - mat.opacity) * 0.1;
        });
        dustParticles.rotation.y = t * 0.025;

        if (st.hoveredZoneIndex !== null && st.activeZoneIndex === null && hoverCardRef.current) {
          const z = ZONES_DATA[st.hoveredZoneIndex];
          hsPosVec.set(...z.worldPos).project(camera);
          const cw = perfCache.vw;
          const ch = perfCache.vh;
          const x = Math.min(Math.max(415, (hsPosVec.x * 0.5 + 0.5) * cw - 120), cw - 280);
          const y = Math.min(Math.max(120, (-hsPosVec.y * 0.5 + 0.5) * ch - 70), ch - 190);
          hoverCardRef.current.style.left = `${x}px`;
          hoverCardRef.current.style.top = `${y}px`;
        }
      } else if (st.mode === 'tour') {
        lightsRef.current.tourLon += (lightsRef.current.targetTourLon - lightsRef.current.tourLon) * 0.08;
        lightsRef.current.tourLat += (lightsRef.current.targetTourLat - lightsRef.current.tourLat) * 0.08;
        const phi = THREE.MathUtils.degToRad(90 - lightsRef.current.tourLat);
        const theta = THREE.MathUtils.degToRad(lightsRef.current.tourLon - 90);
        tourLookTarget
          .set(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta))
          .add(camera.position);
        camera.lookAt(tourLookTarget);

        const cw = perfCache.vw;
        const ch = perfCache.vh;
        camera.getWorldDirection(camDirVec);
        TOUR_ROOMS[st.tourRoom].hotspots.forEach((hs, idx) => {
          const el = hotspotRefs.current[idx];
          if (!el) return;
          hsPosVec.set(...hs.pos);
          const dot = camDirVec.dot(hsPosVec.clone().sub(camera.position).normalize());
          if (dot <= 0.15) {
            el.style.display = 'none';
            return;
          }
          hsPosVec.project(camera);
          el.style.display = 'flex';
          el.style.left = `${(hsPosVec.x * 0.5 + 0.5) * cw}px`;
          el.style.top = `${(-hsPosVec.y * 0.5 + 0.5) * ch}px`;
        });
      } else if (st.mode === 'layers') {
        explorerDesiredPos
          .copy(lightsRef.current.targetCamPos)
          .sub(lightsRef.current.targetLookAt)
          .multiplyScalar(st.explorerZoom)
          .add(lightsRef.current.targetLookAt);
        camera.position.lerp(explorerDesiredPos, 0.06);
        currentLookAt.lerp(lightsRef.current.targetLookAt, 0.06);
        camera.lookAt(currentLookAt);
        layersGroup.rotation.y = t * 0.22 + mouseNDC.x * 0.22;
        layersGroup.rotation.x = 0.18 + mouseNDC.y * 0.08;
        layerMeshes.forEach((m, i) => {
          const targetY = m.userData.baseY * (0.25 + st.explodeFactor * 1.15);
          m.position.y += (targetY - m.position.y) * 0.1;
          const targetScale = i === st.selectedLayerIdx ? 1.05 : 1.0;
          m.scale.x += (targetScale - m.scale.x) * 0.1;
          m.scale.z += (targetScale - m.scale.z) * 0.1;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      heroObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
      renderer.dispose();
    };
  }, []);

  const switchMode = (nextMode: StudioMode) => {
    setMode(nextMode);
    setActiveHotspotIdx(null);
    if (nextMode !== 'tour') setFinishEditorOpen(false);
    const l = lightsRef.current;
    if (l.explorerGroup && l.tourGroup && l.layersGroup) {
      l.explorerGroup.visible = nextMode === 'explorer';
      l.tourGroup.visible = nextMode === 'tour';
      l.layersGroup.visible = nextMode === 'layers';
    }
    if (nextMode === 'explorer') {
      closeZoneDrawer();
    } else if (nextMode === 'tour') {
      if (l.camera) l.camera.position.set(0, 1.75, 1.85);
      l.targetTourLon = 0;
      l.targetTourLat = 0;
      l.tourLon = 0;
      l.tourLat = 0;
      setTourFov(74);
      l.tourRoomGroups.forEach((g, i) => (g.visible = i === tourRoom));
    } else if (nextMode === 'layers') {
      l.targetCamPos.set(0, 2.1, 7.6);
      l.targetLookAt.set(0.6, 0, 0);
    }
  };

  const handleZoomOut = () => {
    if (mode === 'tour') {
      setTourFov((prev) => Math.min(98, prev + 8));
    } else {
      setExplorerZoom((prev) => Math.min(1.75, Number((prev + 0.16).toFixed(2))));
    }
  };

  const handleZoomIn = () => {
    if (mode === 'tour') {
      setTourFov((prev) => Math.max(38, prev - 8));
    } else {
      setExplorerZoom((prev) => Math.max(0.6, Number((prev - 0.16).toFixed(2))));
    }
  };

  const handleResetView = () => {
    setTourFov(74);
    setExplorerZoom(1.0);
    lightsRef.current.targetTourLon = 0;
    lightsRef.current.targetTourLat = 0;
  };

  const applyCabinetFinish = (id: string, hex: number) => {
    setCabinetId(id);
    if (lightsRef.current.matteDarkMat) {
      lightsRef.current.matteDarkMat.color.setHex(hex);
    }
  };

  const applyWallTone = (id: string, hex: number) => {
    setWallId(id);
    if (lightsRef.current.wallMat) {
      lightsRef.current.wallMat.color.setHex(hex);
    }
  };

  const applyMarbleTone = (id: string, hex: number) => {
    setMarbleId(id);
    if (lightsRef.current.marbleTopMat) {
      lightsRef.current.marbleTopMat.color.setHex(hex);
    }
  };

  const activeCabinetLabel = CABINET_FINISHES.find((c) => c.id === cabinetId)?.label ?? 'Satin Walnut';
  const activeWallLabel = WALL_TONES.find((w) => w.id === wallId)?.label ?? 'Warm Alabaster';
  const activeMarbleLabel = MARBLE_TONES.find((m) => m.id === marbleId)?.label ?? 'Carrara White';

  const openZoneDrawer = (idx: number) => {
    setActiveZoneIndex(idx);
    setActiveLayoutIndex(0);
    const z = ZONES_DATA[idx];
    lightsRef.current.targetCamPos.set(...z.camPos);
    lightsRef.current.targetLookAt.set(...z.camTarget);
  };

  const closeZoneDrawer = () => {
    setActiveZoneIndex(null);
    lightsRef.current.targetCamPos.set(0, 4.6, 11.2);
    lightsRef.current.targetLookAt.set(0, 1.1, 0);
  };

  const selectTourRoom = (roomIdx: number) => {
    setTourRoom(roomIdx);
    setActiveHotspotIdx(null);
    lightsRef.current.tourRoomGroups.forEach((g, i) => (g.visible = i === roomIdx));
  };

  const applyLightingMood = (m: LightingMood) => {
    setLightingMood(m);
    const { tourAmbient, tourSun, tourWarm } = lightsRef.current;
    if (!tourAmbient || !tourSun || !tourWarm) return;
    if (m === 'golden') {
      tourAmbient.color.setHex(0xffe0b2);
      tourAmbient.intensity = 0.65;
      tourSun.color.setHex(0xff9e44);
      tourSun.intensity = 1.35;
      tourWarm.intensity = 1.4;
    } else if (m === 'daylight') {
      tourAmbient.color.setHex(0xf1f5f9);
      tourAmbient.intensity = 1.05;
      tourSun.color.setHex(0xffffff);
      tourSun.intensity = 1.5;
      tourWarm.intensity = 0.6;
    } else {
      tourAmbient.color.setHex(0x334155);
      tourAmbient.intensity = 0.4;
      tourSun.color.setHex(0x6366f1);
      tourSun.intensity = 0.45;
      tourWarm.intensity = 2.2;
    }
  };

  const selectLayer = (idx: number) => {
    setSelectedLayerIdx(idx);
    lightsRef.current.layerMeshes.forEach((m, i) => {
      const edge = m.userData.edge as THREE.LineSegments | undefined;
      if (edge) {
        (edge.material as THREE.LineBasicMaterial).opacity = i === idx ? 0.95 : 0.22;
      }
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeZone = activeZoneIndex !== null ? ZONES_DATA[activeZoneIndex] : null;
  const hoveredZone = hoveredZoneIndex !== null ? ZONES_DATA[hoveredZoneIndex] : null;
  const activeLayout = activeZone ? activeZone.layouts[activeLayoutIndex] : null;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[100dvh] min-h-[700px] w-full overflow-x-clip bg-transparent select-none"
    >
      {/* Layer 0: Full-Page Fixed Hardware-Composited Scrolling Interior Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#FAF7F0]">
        <img
          ref={scrollPhotoARef}
          src="/images/smr/hero-interior.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 -top-[2%] w-full h-[112%] object-cover saturate-110 will-change-transform"
          style={{ opacity: 0.88 }}
        />
        <img
          ref={scrollPhotoBRef}
          src="/images/smr/living-room-1.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 -top-[2%] w-full h-[112%] object-cover saturate-110 will-change-transform"
          style={{ opacity: 0 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(250,247,240,0.78) 0%, rgba(250,247,240,0.34) 40%, rgba(250,247,240,0.12) 74%, rgba(250,247,240,0.34) 100%)',
          }}
        />
        <div
          className="animate-champ-a will-change-transform absolute -top-24 -right-24 w-[55vw] h-[55vw] max-w-[780px] max-h-[780px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(212,168,83,0.28) 0%, rgba(212,168,83,0.08) 45%, transparent 72%)',
          }}
        />
        <div
          className="animate-champ-b will-change-transform absolute -bottom-28 -left-24 w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(16,185,129,0.16) 0%, rgba(212,168,83,0.1) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* Fixed Lightweight Scroll-Linked Architectural Blueprint Grid */}
      <div
        ref={gridBgRef}
        className="fixed -top-[88px] inset-x-0 -bottom-[88px] pointer-events-none z-0 opacity-50 will-change-transform"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(184,134,45,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,134,45,0.075) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Interactive Three.js WebGL Canvas (scoped to #home, auto-pauses when scrolled down) */}
      <canvas
        ref={canvasRef}
        id="webgl-canvas"
        className={`absolute inset-0 w-full h-full block z-[1] ${
          scrolledPastHero ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'
        }`}
      />
      {!webglReady && (
        <img
          src="/images/smr/hero-interior.jpg"
          alt="SMR Modulars Luxury Interior"
          className="absolute inset-0 w-full h-full object-cover opacity-75 z-0 pointer-events-none"
        />
      )}

      {/* Floating Mode Navigation Pills (Top-Center below main header) */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 glass-pill rounded-full p-1 flex items-center gap-1 max-w-[95vw] overflow-x-auto">
        <button
          type="button"
          onClick={() => switchMode('explorer')}
          className={`px-3.5 md:px-4 py-1.5 rounded-full text-xs md:text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
            mode === 'explorer' ? 'bg-gold text-white shadow-md font-semibold' : 'text-[#44403C] hover:text-[#1C1917]'
          }`}
        >
          3D Space Explorer
        </button>
        <button
          type="button"
          onClick={() => switchMode('tour')}
          className={`px-3.5 md:px-4 py-1.5 rounded-full text-xs md:text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
            mode === 'tour' ? 'bg-gold text-white shadow-md font-semibold' : 'text-[#44403C] hover:text-[#1C1917]'
          }`}
        >
          360° Interior Tour
        </button>
        <button
          type="button"
          onClick={() => switchMode('layers')}
          className={`px-3.5 md:px-4 py-1.5 rounded-full text-xs md:text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
            mode === 'layers' ? 'bg-gold text-white shadow-md font-semibold' : 'text-[#44403C] hover:text-[#1C1917]'
          }`}
        >
          Material Layers
        </button>
      </div>

      {/* Top-Right 3D Zoom Out / Reset / Zoom In Controls */}
      <div className="hidden sm:flex items-center gap-1 absolute top-20 right-4 md:right-6 z-30 glass-pill rounded-full p-1">
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out 3D view"
          title="Zoom Out"
          className="p-1.5 md:px-2.5 md:py-1.5 rounded-full text-xs font-mono text-[#1C1917] hover:bg-gold/15 hover:text-gold transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <ZoomOut className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Zoom Out</span>
        </button>
        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D camera zoom"
          title="Reset View"
          className="p-1.5 rounded-full text-[#57534E] hover:bg-gold/15 hover:text-gold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in 3D view"
          title="Zoom In"
          className="p-1.5 md:px-2.5 md:py-1.5 rounded-full text-xs font-mono text-[#1C1917] hover:bg-gold/15 hover:text-gold transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <ZoomIn className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Zoom In</span>
        </button>
      </div>

      {/* MODE 1: INTERACTIVE 3D SPACE EXPLORER */}
      {mode === 'explorer' && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          <aside className="glass-panel rounded-3xl p-5 md:p-6 w-[calc(100%-1.5rem)] max-w-[395px] absolute left-3 md:left-6 top-32 md:top-32 max-h-[calc(100%-10rem)] overflow-y-auto pointer-events-auto">
            <div className="font-mono text-[10px] tracking-[0.24em] text-gold uppercase mb-2 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-gold" />
              Own Mysore Plywood Unit · 15+ Yrs
            </div>
            <h1 className="font-serif text-2xl md:text-[30px] leading-[1.15] font-semibold text-[#1C1917] mb-2">
              Crafting Spaces That <span className="text-gradient-gold">Inspire</span>
            </h1>
            <p className="text-xs md:text-[13px] leading-relaxed text-[#44403C] mb-4">
              Certified &amp; registered architects with 10-year written plywood assurance. Hover or click any 3D zone to inspect factory pricing, specs &amp; 360° tour.
            </p>

            <div className="space-y-2.5">
              {ZONES_DATA.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onMouseEnter={() => setHoveredZoneIndex(zone.id)}
                  onMouseLeave={() => setHoveredZoneIndex(null)}
                  onClick={() => openZoneDrawer(zone.id)}
                  className={`zone-card w-full text-left rounded-2xl p-3 border border-gold/25 bg-white/65 flex items-center justify-between gap-3 group cursor-pointer ${
                    activeZoneIndex === zone.id ? 'active' : ''
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] text-gold tracking-widest uppercase mb-0.5">{zone.code}</div>
                    <div className="font-serif text-[15px] font-medium text-[#1C1917] group-hover:text-gold transition-colors">
                      {zone.shortTitle}
                    </div>
                    <div className="text-[11px] text-[#57534E] mt-0.5">{zone.subtitle}</div>
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-600/10 border border-emerald-600/25 px-2.5 py-1 rounded-lg shrink-0">
                    {zone.badgePrice}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-gold/20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-[#8C6115] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Design Planner →</span>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                <span>18 Completed Projects ↓</span>
              </button>
            </div>
          </aside>

          {/* Hover Preview Tooltip */}
          <div
            ref={hoverCardRef}
            className={`hidden md:block absolute z-30 glass-panel rounded-2xl p-4 w-64 pointer-events-none transition-opacity duration-200 ${
              hoveredZone && activeZoneIndex === null ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold">{hoveredZone?.code}</span>
              <span className="font-mono text-[10px] text-emerald-700 font-semibold">{hoveredZone?.delivery}</span>
            </div>
            <div className="font-serif text-base font-semibold text-[#1C1917] mb-1">{hoveredZone?.shortTitle}</div>
            <div className="text-xs text-[#44403C] mb-2">{hoveredZone?.finishHighlight}</div>
            <div className="flex items-center justify-between pt-2 border-t border-gold/20 text-[11px] font-mono text-[#57534E]">
              <span>{hoveredZone?.area}</span>
              <span className="text-gold font-semibold">Click to Explore →</span>
            </div>
          </div>

          {/* Slide-Up Zone Specification Drawer */}
          {activeZone && activeLayout && (
            <div className="absolute bottom-3 left-3 right-3 md:bottom-5 md:left-6 md:right-6 z-30 glass-panel rounded-3xl p-4 md:p-6 pointer-events-auto max-h-[70vh] overflow-y-auto">
              <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-gold/20">
                <div>
                  <div className="font-mono text-[10px] md:text-xs tracking-[0.22em] text-gold uppercase">
                    {activeZone.code} — {activeZone.title}
                  </div>
                  <div className="text-xs text-[#57534E] mt-0.5">
                    Official SMR Modulars factory pricing &amp; material specifications.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeZoneDrawer}
                  aria-label="Close drawer"
                  className="w-9 h-9 rounded-full border border-gold/25 bg-white/75 hover:bg-gold/15 flex items-center justify-center text-[#1C1917] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 space-y-2.5">
                  {activeZone.layouts.map((lay, i) => (
                    <button
                      key={lay.name}
                      type="button"
                      onClick={() => setActiveLayoutIndex(i)}
                      className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        i === activeLayoutIndex
                          ? 'border-gold bg-gold/12'
                          : 'border-gold/20 bg-white/65 hover:border-gold/45'
                      }`}
                    >
                      <div>
                        <div className="font-serif text-sm md:text-base font-medium text-[#1C1917]">{lay.name}</div>
                        <div className="font-mono text-[11px] text-[#57534E] mt-0.5">{lay.meta}</div>
                      </div>
                      <div className="font-mono text-xs md:text-sm font-semibold text-emerald-700 bg-emerald-600/10 border border-emerald-600/25 px-3 py-1 rounded-lg shrink-0">
                        {lay.price}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-gold/30 bg-white/75 p-4 md:p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-gold">Selected Specification</span>
                      <span className="font-mono text-sm font-bold text-emerald-700">{activeLayout.price}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-1.5">{activeLayout.name}</h3>
                    <p className="text-xs text-[#44403C] leading-relaxed mb-4">{activeLayout.specs}</p>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTourRoom(activeZone.id);
                        switchMode('tour');
                      }}
                      className="btn-emerald w-full rounded-xl py-2.5 px-4 text-xs md:text-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Compass className="w-4 h-4" />
                      <span>Launch 360° Interior Tour</span>
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => scrollTo('projects')}
                        className="rounded-xl py-2 px-3 text-xs font-medium text-[#1C1917] border border-gold/25 bg-white/80 hover:bg-gold/10 cursor-pointer"
                      >
                        Real Photos Gallery
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuote?.(activeLayout.name)}
                        className="rounded-xl py-2 px-3 text-xs font-medium text-[#8C6115] border border-gold/35 bg-gold/10 hover:bg-gold/20 cursor-pointer"
                      >
                        Request Quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: 360° INTERIOR TOUR */}
      {mode === 'tour' && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="absolute top-32 left-1/2 -translate-x-1/2 glass-pill rounded-full px-5 py-2 flex items-center gap-3 pointer-events-auto whitespace-nowrap">
            <span className="font-serif text-sm font-semibold text-[#1C1917]">{TOUR_ROOMS[tourRoom].name}</span>
            <span className="w-1 h-1 rounded-full bg-gold" />
            <span className="font-mono text-[10px] md:text-xs text-gold uppercase tracking-wider">Drag 360°</span>
          </div>

          {/* Projected 3D Feature Hotspots */}
          {TOUR_ROOMS[tourRoom].hotspots.map((hs, idx) => (
            <button
              key={`${tourRoom}-${idx}`}
              ref={(el) => {
                hotspotRefs.current[idx] = el;
              }}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const rect = e.currentTarget.getBoundingClientRect();
                setHotspotAnchor({
                  left: Math.min(Math.max(16, rect.left - 100), window.innerWidth - 304),
                  top: Math.min(Math.max(110, rect.top + 28), window.innerHeight - 200),
                });
                setActiveHotspotIdx(idx);
              }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 group cursor-pointer"
            >
              <span className="hotspot-dot relative w-4 h-4 rounded-full bg-gold border-2 border-white shadow-lg" />
              <span className="glass-pill rounded-full px-2.5 py-1 text-[11px] font-medium text-[#1C1917] whitespace-nowrap group-hover:border-gold/60 transition-colors">
                {hs.title}
              </span>
            </button>
          ))}

          {activeHotspotIdx !== null && (
            <div
              style={{ left: hotspotAnchor.left, top: hotspotAnchor.top }}
              className="absolute z-30 glass-panel rounded-2xl p-4 w-72 pointer-events-auto border-gold/40"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                  {TOUR_ROOMS[tourRoom].hotspots[activeHotspotIdx].tag}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveHotspotIdx(null)}
                  className="text-[#57534E] hover:text-[#1C1917] text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <h4 className="font-serif text-base font-semibold text-[#1C1917] mb-1">
                {TOUR_ROOMS[tourRoom].hotspots[activeHotspotIdx].title}
              </h4>
              <p className="text-xs text-[#44403C] leading-relaxed">
                {TOUR_ROOMS[tourRoom].hotspots[activeHotspotIdx].desc}
              </p>
            </div>
          )}

          {/* Live Whole Home & Room Finish Customizer Panel */}
          {finishEditorOpen && (
            <div className="absolute bottom-32 left-3 right-3 md:left-1/2 md:-translate-x-1/2 md:w-[min(92vw,760px)] z-30 glass-panel rounded-2xl p-4 pointer-events-auto border border-gold/35 shadow-elevated max-h-[60vh] overflow-y-auto">
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-gold/20">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold font-semibold">
                    Live 3D Customizer · {TOUR_ROOMS[tourRoom].name}
                  </span>
                  <p className="text-xs text-[#57534E]">
                    Tap swatches below to preview live finish &amp; whole-home edits in 3D before booking your quote.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFinishEditorOpen(false)}
                  aria-label="Close finish editor"
                  className="p-1.5 rounded-full hover:bg-gold/15 text-[#1C1917] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                    Cabinet Wood
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {CABINET_FINISHES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => applyCabinetFinish(c.id, c.hex)}
                        title={c.label}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium cursor-pointer transition-all ${
                          cabinetId === c.id
                            ? 'border-gold bg-gold/15 text-[#1C1917] font-semibold'
                            : 'border-gold/20 bg-white/75 text-[#44403C] hover:border-gold/50'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: c.swatch }}
                        />
                        <span>{c.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                    Walls &amp; Ceiling
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {WALL_TONES.map((wTone) => (
                      <button
                        key={wTone.id}
                        type="button"
                        onClick={() => applyWallTone(wTone.id, wTone.hex)}
                        title={wTone.label}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium cursor-pointer transition-all ${
                          wallId === wTone.id
                            ? 'border-gold bg-gold/15 text-[#1C1917] font-semibold'
                            : 'border-gold/20 bg-white/75 text-[#44403C] hover:border-gold/50'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: wTone.swatch }}
                        />
                        <span>{wTone.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                    Countertop &amp; Marble
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {MARBLE_TONES.map((mTone) => (
                      <button
                        key={mTone.id}
                        type="button"
                        onClick={() => applyMarbleTone(mTone.id, mTone.hex)}
                        title={mTone.label}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium cursor-pointer transition-all ${
                          marbleId === mTone.id
                            ? 'border-gold bg-gold/15 text-[#1C1917] font-semibold'
                            : 'border-gold/20 bg-white/75 text-[#44403C] hover:border-gold/50'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: mTone.swatch }}
                        />
                        <span>{mTone.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                    Plywood Spec
                  </p>
                  <div className="flex flex-col gap-1">
                    {PLY_PACKAGES.map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setPlyPackage(pkg)}
                        className={`text-left px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer transition-all ${
                          plyPackage === pkg
                            ? 'border-emerald-600 bg-emerald-600/10 text-emerald-800 font-semibold'
                            : 'border-gold/20 bg-white/75 text-[#44403C] hover:border-gold/50'
                        }`}
                      >
                        {pkg}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Floating Control Dock */}
          <div className="absolute bottom-5 left-3 right-3 sm:right-40 md:left-1/2 md:right-auto md:-translate-x-1/2 md:max-w-[calc(100vw-16rem)] glass-panel rounded-2xl md:rounded-full p-2 md:px-3.5 md:py-1.5 flex flex-wrap items-center justify-center gap-1.5 md:gap-2 pointer-events-auto">
            <div className="flex flex-wrap items-center justify-center gap-1 bg-gold/10 rounded-full p-1">
              {['Modular Kitchen', 'Walk-In Wardrobe', 'Living & TV', 'Whole Home'].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => selectTourRoom(i)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    tourRoom === i ? 'bg-gold text-white font-semibold' : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="hidden md:block w-[1px] h-6 bg-gold/25" />
            <div className="flex items-center gap-1 bg-gold/10 rounded-full p-1">
              {(['golden', 'daylight', 'evening'] as LightingMood[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => applyLightingMood(m)}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-medium capitalize cursor-pointer whitespace-nowrap ${
                    lightingMood === m ? 'bg-amber-600 text-white border border-amber-700/40' : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  {m === 'golden' ? 'Golden Hour' : m === 'daylight' ? 'Daylight' : 'Evening'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setFinishEditorOpen((prev) => !prev)}
              aria-expanded={finishEditorOpen}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                finishEditorOpen
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white/85 text-[#1C1917] border-gold/40 hover:border-gold hover:bg-gold/10'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-gold" />
              <span>Edit Finishes</span>
            </button>
            <div className="flex sm:hidden items-center gap-1 bg-gold/10 rounded-full p-1">
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Zoom out 3D view mobile"
                className="p-1.5 rounded-full text-[#1C1917] hover:bg-gold/15"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset 3D camera zoom mobile"
                className="p-1.5 rounded-full text-[#57534E] hover:bg-gold/15"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom in 3D view mobile"
                className="p-1.5 rounded-full text-[#1C1917] hover:bg-gold/15"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenQuote?.(
                  `${TOUR_ROOMS[tourRoom].name} (${activeCabinetLabel}, ${activeWallLabel}, ${activeMarbleLabel} — ${plyPackage})`
                )
              }
              className="btn-emerald rounded-full px-4 py-1.5 text-xs cursor-pointer whitespace-nowrap"
            >
              Get Quote for This Space
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: 3D MATERIAL LAYERS */}
      {mode === 'layers' && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          <aside className="glass-panel rounded-3xl p-5 md:p-6 w-[calc(100%-1.5rem)] max-w-[400px] absolute left-3 md:left-6 top-32 max-h-[calc(100%-14rem)] overflow-y-auto pointer-events-auto">
            <div className="font-mono text-[10px] tracking-[0.24em] text-gold uppercase mb-2 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-gold" />
              Precision Factory Engineering
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] mb-2">
              Engineered In Our Own Mysore Unit.
            </h2>
            <p className="text-xs text-[#44403C] leading-relaxed mb-4">
              Technology equal to Century (we supply ply to Austin &amp; Century), crafted with 19mm MR, BWR &amp; Pure BWP Gurjan Plywood backed by a 10-year written assurance.
            </p>

            <div className="rounded-2xl bg-white/70 border border-gold/25 p-3.5 mb-4">
              <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                <span className="text-[#44403C] uppercase tracking-wider">Explode / Assemble Layers</span>
                <span className="text-gold font-semibold">{explodePct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={explodePct}
                onChange={(e) => setExplodePct(Number(e.target.value))}
                className="luxury-slider"
              />
            </div>

            <div className="space-y-2">
              {LAYER_ITEMS.map((item, i) => (
                <button
                  key={item.tag}
                  type="button"
                  onClick={() => selectLayer(i)}
                  className={`w-full text-left rounded-xl p-3 border transition-all cursor-pointer ${
                    selectedLayerIdx === i ? 'border-gold bg-gold/12' : 'border-gold/20 bg-white/65 hover:border-gold/45'
                  }`}
                >
                  <div className="font-mono text-[10px] text-gold uppercase tracking-wider">{item.tag}</div>
                  <div className="text-xs font-semibold text-[#1C1917] mt-0.5">{item.title}</div>
                </button>
              ))}
            </div>
          </aside>

          <div className="absolute bottom-4 left-3 right-3 md:bottom-5 md:left-6 md:right-6 glass-panel rounded-2xl p-3.5 md:px-8 md:py-4 grid grid-cols-2 md:grid-cols-4 gap-4 pointer-events-auto">
            <div>
              <div className="font-serif text-xl md:text-2xl font-bold text-gold">15+ Years</div>
              <div className="font-mono text-[10px] text-[#57534E] uppercase tracking-wider">Interior Experience</div>
            </div>
            <div>
              <div className="font-serif text-xl md:text-2xl font-bold text-[#1C1917]">10 Years</div>
              <div className="font-mono text-[10px] text-[#57534E] uppercase tracking-wider">Written Plywood Assurance</div>
            </div>
            <div>
              <div className="font-serif text-xl md:text-2xl font-bold text-emerald-700">50+ Projects</div>
              <div className="font-mono text-[10px] text-[#57534E] uppercase tracking-wider">Delivered Nationwide</div>
            </div>
            <div>
              <div className="font-serif text-xl md:text-2xl font-bold text-[#1C1917]">Mysore</div>
              <div className="font-mono text-[10px] text-[#57534E] uppercase tracking-wider">Own Plywood Factory</div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Scroll Indicator to Portfolio, Rate Calculator & Enquiries */}
      {mode === 'explorer' && activeZoneIndex === null && (
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-44 z-20 glass-pill rounded-full px-4 py-2 text-xs font-mono text-[#1C1917] font-medium hover:text-gold hover:border-gold/60 transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <span>Scroll for Rate Card &amp; 18 Real Photos</span>
          <ArrowDown className="w-3.5 h-3.5 text-gold animate-bounce" />
        </button>
      )}
    </section>
  );
}
