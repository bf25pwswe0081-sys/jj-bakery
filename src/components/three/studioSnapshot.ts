import * as THREE from 'three';
import { CakeItem } from '@/data/cakes';
import { getCrumbBumpTexture, getStonewareTexture, getTorchedMeringueTexture } from './textures';

const snapshotCache = new Map<string, string>();
let sharedRenderer: THREE.WebGLRenderer | null = null;
let sharedEnvMap: THREE.Texture | null = null;

function getRenderer(): THREE.WebGLRenderer {
  if (sharedRenderer) return sharedRenderer;
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(640, 640);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Build procedural studio PMREM environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#EFE7DA');

  const panel1 = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({ color: '#FFFDF8', side: THREE.DoubleSide })
  );
  panel1.position.set(0, 5, -6);
  panel1.lookAt(0, 0, 0);
  envScene.add(panel1);

  const panel2 = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 5),
    new THREE.MeshBasicMaterial({ color: '#F5E8D8', side: THREE.DoubleSide })
  );
  panel2.position.set(-6, 3, 2);
  panel2.lookAt(0, 0, 0);
  envScene.add(panel2);

  sharedEnvMap = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();

  sharedRenderer = renderer;
  return renderer;
}

/**
 * Renders a studio-lit 3D WebGL photograph of a cake or cupcake onto a cached PNG data URL.
 */
export function renderStudioCakePhoto(item: CakeItem, isCupcake = false): string {
  const cacheKey = `${item.id}-${isCupcake ? 'cupcake' : 'cake'}`;
  const cached = snapshotCache.get(cacheKey);
  if (cached) return cached;

  const renderer = getRenderer();
  const scene = new THREE.Scene();
  scene.environment = sharedEnvMap;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, isCupcake ? 1.55 : 1.75, isCupcake ? 4.0 : 4.6);
  camera.lookAt(0, 0.15, 0);

  // Studio Lighting
  scene.add(new THREE.AmbientLight('#FFF7EC', 0.55));
  const keyLight = new THREE.DirectionalLight('#FFF3E2', 1.7);
  keyLight.position.set(3.5, 6, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#EAE8F4', 0.45);
  fillLight.position.set(-4, 2.5, 2);
  scene.add(fillLight);

  const rimLight = new THREE.SpotLight('#FFEBD4', 1.2, 15, 0.6, 0.8);
  rimLight.position.set(0, 4.5, -5);
  scene.add(rimLight);

  const crumbBump = getCrumbBumpTexture(2);
  const stoneware = getStonewareTexture();
  const meringueTex = getTorchedMeringueTexture();

  const root = new THREE.Group();

  // Ceramic Pedestal / Plate
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.15, 0.08, 48),
    new THREE.MeshPhysicalMaterial({
      map: stoneware,
      color: '#FAF6F0',
      roughness: 0.32,
      clearcoat: 0.25,
    })
  );
  plate.position.y = -0.52;
  plate.receiveShadow = true;
  root.add(plate);

  // Soft shadow disc on plate
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.08, 36),
    new THREE.MeshBasicMaterial({
      color: '#291B16',
      transparent: true,
      opacity: 0.14,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -0.475;
  root.add(shadowDisc);

  if (isCupcake) {
    // Fluted Cupcake Parchment Liner
    const liner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.48, 0.62, 28),
      new THREE.MeshStandardMaterial({
        color: '#E7D8C3',
        roughness: 0.88,
      })
    );
    liner.position.y = -0.16;
    liner.castShadow = true;
    root.add(liner);

    // Baked Cupcake Dome
    const spongeDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.67, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.48),
      new THREE.MeshPhysicalMaterial({
        color: item.palette.sponge,
        bumpMap: crumbBump,
        bumpScale: 0.03,
        roughness: 0.84,
      })
    );
    spongeDome.position.y = 0.06;
    spongeDome.castShadow = true;
    root.add(spongeDome);

    // Sculpted Piped Swirl Frosting (Lathe spiral tiers)
    for (let tier = 0; tier < 3; tier++) {
      const r = 0.56 - tier * 0.15;
      const y = 0.22 + tier * 0.19;
      const swirl = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.62, 0.15 - tier * 0.02, 20, 36),
        new THREE.MeshPhysicalMaterial({
          color: item.palette.glaze,
          roughness: 0.24,
          sheen: 0.35,
          clearcoat: item.category === 'Chocolate' ? 0.55 : 0.18,
        })
      );
      swirl.rotation.x = Math.PI / 2;
      swirl.position.y = y;
      swirl.castShadow = true;
      root.add(swirl);
    }

    // Top Piped Peak
    const peak = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.28, 24),
      new THREE.MeshPhysicalMaterial({
        color: item.palette.glaze,
        roughness: 0.24,
        sheen: 0.35,
      })
    );
    peak.position.y = 0.74;
    peak.castShadow = true;
    root.add(peak);

    // Top Garnish
    const garnish = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 20, 18),
      new THREE.MeshPhysicalMaterial({
        color: item.palette.topping,
        roughness: 0.3,
        clearcoat: 0.5,
      })
    );
    garnish.scale.set(1, 0.85, 1);
    garnish.position.set(0.06, 0.84, 0.06);
    garnish.castShadow = true;
    root.add(garnish);
  } else {
    // Tall Layered Luxury Birthday Cake
    const tierHeight = 0.96;
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.96, 0.98, tierHeight, 48),
      new THREE.MeshPhysicalMaterial({
        color: item.palette.filling,
        roughness: item.category === 'Chocolate' ? 0.14 : 0.32,
        clearcoat: item.category === 'Chocolate' ? 0.85 : 0.2,
        sheen: 0.3,
      })
    );
    body.position.y = 0.02;
    body.castShadow = true;
    body.receiveShadow = true;
    root.add(body);

    // Subtle Sponge Band or Drip Collar
    if (item.geometryStyle === 'drip' || item.geometryStyle === 'dome') {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.975, 0.975, 0.18, 48),
        new THREE.MeshPhysicalMaterial({
          color: item.palette.glaze,
          roughness: 0.08,
          clearcoat: 1,
          clearcoatRoughness: 0.04,
        })
      );
      cap.position.y = 0.44;
      cap.castShadow = true;
      root.add(cap);

      // Glossy Drips
      [0, 0.9, 1.85, 2.7, 3.65, 4.5, 5.4].forEach((a, i) => {
        const len = 0.24 + (i % 3) * 0.14;
        const drip = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.065, len, 8, 14),
          new THREE.MeshPhysicalMaterial({
            color: item.palette.glaze,
            roughness: 0.08,
            clearcoat: 1,
          })
        );
        drip.position.set(Math.cos(a) * 0.96, 0.34 - len * 0.45, Math.sin(a) * 0.96);
        root.add(drip);
      });
    } else if (item.geometryStyle === 'layered') {
      // Exposed Red Velvet Sponge Bands
      [-0.24, 0.08, 0.38].forEach((y) => {
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(0.968, 0.968, 0.12, 48),
          new THREE.MeshPhysicalMaterial({
            color: item.palette.sponge,
            bumpMap: crumbBump,
            bumpScale: 0.035,
            roughness: 0.88,
          })
        );
        band.position.y = y;
        root.add(band);
      });
    }

    // Crown of Piped Rosettes & Berries
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rosette = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 18, 18),
        new THREE.MeshPhysicalMaterial({
          map: item.geometryStyle === 'tart' ? meringueTex : undefined,
          color: item.palette.glaze,
          roughness: 0.28,
          sheen: 0.35,
        })
      );
      rosette.scale.set(1, 0.78, 1);
      rosette.position.set(Math.cos(a) * 0.62, 0.56, Math.sin(a) * 0.62);
      rosette.castShadow = true;
      root.add(rosette);

      if (i % 2 === 0) {
        const berry = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 16, 16),
          new THREE.MeshPhysicalMaterial({
            color: item.palette.topping,
            roughness: 0.32,
            clearcoat: 0.45,
          })
        );
        berry.position.set(Math.cos(a + 0.35) * 0.42, 0.6, Math.sin(a + 0.35) * 0.42);
        berry.castShadow = true;
        root.add(berry);
      }
    }
  }

  root.rotation.y = 0.45;
  scene.add(root);

  renderer.render(scene, camera);
  const dataUrl = renderer.domElement.toDataURL('image/png');
  snapshotCache.set(cacheKey, dataUrl);
  return dataUrl;
}
