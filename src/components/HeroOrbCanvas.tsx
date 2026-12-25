import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated math helpers outside the render loop to prevent GC stalls.
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function HeroOrbCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = Math.max(container.clientWidth, 300);
    let height = Math.max(container.clientHeight, 300);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflection for metallic rings and faceted glass shell.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    // Warm/cool studio lighting rig.
    const hemiLight = new THREE.HemisphereLight(0x8be9fd, 0x2e1065, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const rimPurple = new THREE.DirectionalLight(0xc084fc, 1.9);
    rimPurple.position.set(-5.0, 2.2, -3.5);
    scene.add(rimPurple);

    const rimPink = new THREE.PointLight(0xf472b6, 12, 16);
    rimPink.position.set(2.4, -2.5, 3.0);
    scene.add(rimPink);

    const rimCyan = new THREE.PointLight(0x22d3ee, 10, 14);
    rimCyan.position.set(-2.8, 1.6, 2.8);
    scene.add(rimCyan);

    // Track disposable resources cleanly.
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const registerMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Composite AI Core Group (10+ layered parts).
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // 1. Inner luminous neural heart
    const heartGeo = registerGeo(new THREE.IcosahedronGeometry(0.72, 2));
    const heartMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x7c3aed,
        emissiveIntensity: 1.55,
        roughness: 0.28,
        metalness: 0.4,
        flatShading: true,
      })
    );
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    orbGroup.add(heartMesh);

    // 2. Outer translucent sculpted faceted shell
    const shellGeo = registerGeo(new THREE.IcosahedronGeometry(1.18, 2));
    const shellMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        metalness: 0.18,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.9,
        iridescenceIOR: 1.35,
        transparent: true,
        opacity: isSoftwareGl ? 0.32 : 0.28,
        transmission: isSoftwareGl ? 0 : 0.52,
        ior: 1.48,
        thickness: 0.9,
        depthWrite: false,
      })
    );
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.renderOrder = 2;
    orbGroup.add(shellMesh);

    // 3. Precision geodesic wireframe cage
    const cageGeo = registerGeo(new THREE.WireframeGeometry(registerGeo(new THREE.IcosahedronGeometry(1.36, 1))));
    const cageMat = registerMat(
      new THREE.LineBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.48,
      })
    );
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    orbGroup.add(cageLines);

    // 4. Equatorial brushed titanium & cyan orbital ring
    const ring1Group = new THREE.Group();
    const ring1Geo = registerGeo(new THREE.TorusGeometry(1.88, 0.032, 20, 128));
    const ring1Mat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x67e8f9,
        metalness: 0.92,
        roughness: 0.16,
        emissive: 0x0891b2,
        emissiveIntensity: 0.42,
        clearcoat: 0.8,
      })
    );
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Group.add(ring1);
    ring1Group.rotation.set(Math.PI * 0.34, 0.25, 0.18);
    orbGroup.add(ring1Group);

    // 5. Tilted purple brushed gyroscopic ring
    const ring2Group = new THREE.Group();
    const ring2Geo = registerGeo(new THREE.TorusGeometry(2.14, 0.022, 16, 128));
    const ring2Mat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc084fc,
        metalness: 0.88,
        roughness: 0.24,
        emissive: 0x7e22ce,
        emissiveIntensity: 0.48,
      })
    );
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Group.add(ring2);
    ring2Group.rotation.set(-Math.PI * 0.26, 0.65, -0.35);
    orbGroup.add(ring2Group);

    // 6. Outer pink-blue slender orbital arc ring
    const ring3Group = new THREE.Group();
    const ring3Geo = registerGeo(new THREE.TorusGeometry(2.42, 0.014, 12, 128));
    const ring3Mat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xf472b6,
        metalness: 0.85,
        roughness: 0.28,
        emissive: 0xdb2777,
        emissiveIntensity: 0.45,
      })
    );
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3Group.add(ring3);
    ring3Group.rotation.set(Math.PI * 0.52, -0.4, 0.72);
    orbGroup.add(ring3Group);

    // 7. Instanced orbital neural nodes (48 glowing nodes along Fibonacci shell)
    const nodeCount = 48;
    const nodeGeo = registerGeo(new THREE.OctahedronGeometry(0.055, 0));
    const nodeMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.35,
        roughness: 0.25,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.55,
      })
    );
    const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodeMeta: Array<{ radius: number; theta: number; y: number; speed: number; phase: number; scale: number }> = [];
    const paletteHex = [0x67e8f9, 0xa855f7, 0x60a5fa, 0xf472b6];

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rRing = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const radius = 1.62 + (i % 4) * 0.24;
      const scale = 0.85 + (i % 5) * 0.12;
      nodeMeta.push({
        radius,
        theta,
        y,
        speed: 0.18 + (i % 6) * 0.04,
        phase: i * 0.45,
        scale,
      });

      _dummy.position.set(
        Math.cos(theta) * rRing * radius,
        y * radius * 0.92,
        Math.sin(theta) * rRing * radius
      );
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      nodeMesh.setMatrixAt(i, _dummy.matrix);

      _color.setHex(paletteHex[i % paletteHex.length]);
      nodeMesh.setColorAt(i, _color);
    }
    nodeMesh.instanceMatrix.needsUpdate = true;
    if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;
    nodeMesh.computeBoundingSphere();
    nodeMesh.frustumCulled = false;
    orbGroup.add(nodeMesh);

    // 8-11. Floating faceted geometric satellites
    const satellites: Array<{ mesh: THREE.Mesh; basePos: [number, number, number]; phase: number; rotSpeed: number }> = [];
    const satDefs: Array<{
      geo: THREE.BufferGeometry;
      color: number;
      emissive: number;
      pos: [number, number, number];
      phase: number;
      rotSpeed: number;
    }> = [
      {
        geo: registerGeo(new THREE.OctahedronGeometry(0.18, 0)),
        color: 0x67e8f9,
        emissive: 0x0891b2,
        pos: [2.25, 1.05, 0.4],
        phase: 0.4,
        rotSpeed: 0.85,
      },
      {
        geo: registerGeo(new THREE.TetrahedronGeometry(0.19, 0)),
        color: 0xc084fc,
        emissive: 0x7e22ce,
        pos: [-2.18, -0.78, 0.65],
        phase: 1.9,
        rotSpeed: -0.7,
      },
      {
        geo: registerGeo(new THREE.IcosahedronGeometry(0.14, 0)),
        color: 0xf472b6,
        emissive: 0xdb2777,
        pos: [-1.45, 1.62, -0.5],
        phase: 3.1,
        rotSpeed: 0.95,
      },
      {
        geo: registerGeo(new THREE.OctahedronGeometry(0.13, 0)),
        color: 0x60a5fa,
        emissive: 0x2563eb,
        pos: [1.58, -1.52, -0.25],
        phase: 4.5,
        rotSpeed: -0.65,
      },
    ];

    for (const def of satDefs) {
      const mat = registerMat(
        new THREE.MeshPhysicalMaterial({
          color: def.color,
          emissive: def.emissive,
          emissiveIntensity: 0.55,
          metalness: 0.78,
          roughness: 0.18,
          clearcoat: 1.0,
        })
      );
      const mesh = new THREE.Mesh(def.geo, mat);
      mesh.position.set(...def.pos);
      orbGroup.add(mesh);
      satellites.push({ mesh, basePos: def.pos, phase: def.phase, rotSpeed: def.rotSpeed });
    }

    // Subtle deep-field star dust halo around orb
    const dustCount = 120;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.6 + Math.random() * 1.9;
      const u = Math.random() * 2 - 1;
      const phi = Math.random() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      dustPositions[i * 3] = s * Math.cos(phi) * r;
      dustPositions[i * 3 + 1] = u * r * 0.85;
      dustPositions[i * 3 + 2] = s * Math.sin(phi) * r;
    }
    const dustGeo = registerGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = registerMat(
      new THREE.PointsMaterial({
        color: 0xa5f3fc,
        size: 0.032,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      })
    );
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    orbGroup.add(dustPoints);

    // Pre-warm shaders on GPU devices.
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - (rect.left + rect.width / 2)) / Math.max(window.innerWidth * 0.5, 1));
      const ny = ((e.clientY - (rect.top + rect.height / 2)) / Math.max(window.innerHeight * 0.5, 1));
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      width = Math.max(container.clientWidth, 260);
      height = Math.max(container.clientHeight, 260);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const updateScene = (elapsed: number, dt: number) => {
      pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4.5, dt);
      pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4.5, dt);

      orbGroup.rotation.y = elapsed * 0.14 + pointerSmooth.x * 0.42;
      orbGroup.rotation.x = Math.sin(elapsed * 0.28) * 0.08 + pointerSmooth.y * 0.28;
      orbGroup.position.y = Math.sin(elapsed * 0.9) * 0.09;

      heartMesh.rotation.y = -elapsed * 0.42;
      heartMesh.rotation.x = elapsed * 0.26;
      const pulse = 1 + Math.sin(elapsed * 1.8) * 0.045;
      heartMesh.scale.setScalar(pulse);

      shellMesh.rotation.y = elapsed * 0.18;
      shellMesh.rotation.z = elapsed * 0.11;

      cageLines.rotation.y = -elapsed * 0.16;
      cageLines.rotation.z = elapsed * 0.08;

      ring1Group.rotation.z = 0.18 + elapsed * 0.34;
      ring2Group.rotation.x = -Math.PI * 0.26 + Math.sin(elapsed * 0.35) * 0.22;
      ring2Group.rotation.z = -0.35 - elapsed * 0.28;
      ring3Group.rotation.y = -0.4 + elapsed * 0.22;

      for (let i = 0; i < nodeCount; i++) {
        const meta = nodeMeta[i];
        const angle = meta.theta + elapsed * meta.speed;
        const rRing = Math.sqrt(Math.max(0, 1 - meta.y * meta.y));
        const bob = Math.sin(elapsed * 1.4 + meta.phase) * 0.05;
        _dummy.position.set(
          Math.cos(angle) * rRing * (meta.radius + bob),
          meta.y * meta.radius * 0.92 + bob * 0.5,
          Math.sin(angle) * rRing * (meta.radius + bob)
        );
        _dummy.rotation.set(elapsed * 0.6 + meta.phase, elapsed * 0.4, 0);
        _dummy.scale.setScalar(meta.scale);
        _dummy.updateMatrix();
        nodeMesh.setMatrixAt(i, _dummy.matrix);
      }
      nodeMesh.instanceMatrix.needsUpdate = true;

      for (const sat of satellites) {
        sat.mesh.position.y = sat.basePos[1] + Math.sin(elapsed * 1.25 + sat.phase) * 0.16;
        sat.mesh.rotation.x = elapsed * sat.rotSpeed;
        sat.mesh.rotation.y = elapsed * sat.rotSpeed * 0.75;
      }

      dustPoints.rotation.y = -elapsed * 0.05;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync?.(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync?.(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      updateScene(elapsed, dt);
      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    if (prefersReduced) {
      updateScene(0.8, 0.016);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D AI orb centerpiece"
      className="relative h-full w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]"
    />
  );
}
