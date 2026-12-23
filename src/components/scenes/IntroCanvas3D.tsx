import { Component, MutableRefObject, ReactNode, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { isSoftwareWebGL, prefersReducedMotion } from "../../lib/utils";

interface IntroCanvas3DProps {
  scrollProgressRef: MutableRefObject<number>;
}

const CORE_VERTEX = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  float wave(vec3 p) {
    return sin(p.x * 2.4 + uTime * 0.85) * cos(p.y * 2.6 - uTime * 0.72) * sin(p.z * 2.2 + uTime * 0.64);
  }

  void main() {
    vNormal = normalize(normalMatrix * normal);
    float amp = 0.14 + uScroll * 0.16;
    float disp = wave(position * 1.5) * amp;
    disp += sin(position.y * 5.0 + uTime * 1.4 + uMouse.x * 2.4) * 0.04;
    vDisplacement = disp;

    vec3 newPos = position + normal * disp;
    vec4 worldPosition = modelMatrix * vec4(newPos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CORE_FRAGMENT = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uCoral;
  uniform vec3 uCyan;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(dot(normalize(vNormal), viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 2.35);

    // Chromatic rim sweep between coral-orange and electric cyan
    float scan = sin(vWorldPos.y * 20.0 - uTime * 2.8) * 0.5 + 0.5;
    float split = sin(vWorldPos.x * 3.0 + uTime * 0.9) * 0.5 + 0.5;

    vec3 obsidian = vec3(0.032, 0.032, 0.045);
    vec3 ridge = mix(uCyan, uCoral, smoothstep(-0.08, 0.14, vDisplacement));
    vec3 rim = mix(uCyan * 1.15, uCoral * 1.35, clamp(split + uScroll * 0.35, 0.0, 1.0));

    vec3 finalCol = obsidian + ridge * 0.28 + rim * fresnel * (1.25 + scan * 0.28);
    finalCol += uCoral * smoothstep(0.09, 0.19, vDisplacement) * 0.42;

    gl_FragColor = vec4(finalCol, 0.95);
  }
`;

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const envRT = pmrem.fromScene(room, 0.04);
    scene.environment = envRT.texture;
    return () => {
      scene.environment = null;
      envRT.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

const _dummy = new THREE.Object3D();

function CyberHorizonGrid({ reduced }: { reduced: boolean }) {
  const floorRef = useRef<THREE.GridHelper>(null);
  const ceilRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (reduced) return;
    const zShift = (state.clock.getElapsedTime() * 0.65) % 1.0;
    if (floorRef.current) {
      floorRef.current.position.z = zShift;
    }
    if (ceilRef.current) {
      ceilRef.current.position.z = zShift;
    }
  });

  return (
    <group>
      <gridHelper
        ref={floorRef}
        args={[40, 40, "#FF5733", "#1e2330"]}
        position={[0, -3.1, 0]}
      />
      <gridHelper
        ref={ceilRef}
        args={[40, 40, "#00F0FF", "#161b26"]}
        position={[0, 3.6, 0]}
      />
    </group>
  );
}

function CinemaCore3D({
  scrollProgressRef,
  reduced,
}: {
  scrollProgressRef: MutableRefObject<number>;
  reduced: boolean;
}) {
  const { camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const innerCageRef = useRef<THREE.Mesh>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const smoothedScroll = useRef(0);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uCoral: { value: new THREE.Color("#FF5733") },
      uCyan: { value: new THREE.Color("#00F0FF") },
    }),
    []
  );

  // Machined calibration tick marks around outer gyroscope
  useEffect(() => {
    const ticks = ticksRef.current;
    if (!ticks) return;
    const count = 60;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = 2.45;
      _dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      _dummy.rotation.set(0, 0, angle);
      const major = i % 5 === 0;
      _dummy.scale.set(major ? 0.2 : 0.085, major ? 0.024 : 0.012, 0.028);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    ticks.computeBoundingSphere();
  }, []);

  // Floating orbital constellation nodes
  useEffect(() => {
    const nodes = nodesRef.current;
    if (!nodes) return;
    const count = 28;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.75 + (i % 3) * 0.32;
      _dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      _dummy.rotation.set(0, 0, 0);
      const s = i % 4 === 0 ? 0.055 : 0.028;
      _dummy.scale.set(s, s, s);
      _dummy.updateMatrix();
      nodes.setMatrixAt(i, _dummy.matrix);
    }
    nodes.instanceMatrix.needsUpdate = true;
    nodes.computeBoundingSphere();
  }, []);

  // Depth particle starfield
  const particleGeo = useMemo(() => {
    const count = 320;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#00F0FF",
        size: 0.032,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [particleGeo, particleMat]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    pointer.current.x = THREE.MathUtils.damp(
      pointer.current.x,
      state.pointer.x,
      3.4,
      delta
    );
    pointer.current.y = THREE.MathUtils.damp(
      pointer.current.y,
      state.pointer.y,
      3.4,
      delta
    );

    smoothedScroll.current = THREE.MathUtils.damp(
      smoothedScroll.current,
      scrollProgressRef.current,
      4.5,
      delta
    );

    const sp = smoothedScroll.current;

    if (!reduced) {
      coreUniforms.uTime.value = t;
    }
    coreUniforms.uScroll.value = sp;
    coreUniforms.uMouse.value.set(pointer.current.x, pointer.current.y);

    // Camera smoothly dollies forward on scroll + subtle pointer parallax
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      6.9 - sp * 3.1,
      4.2,
      delta
    );
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.current.x * 0.55,
      3.5,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      0.15 + pointer.current.y * 0.35,
      3.5,
      delta
    );
    camera.lookAt(0, 0, 0);

    if (rootRef.current) {
      rootRef.current.rotation.y =
        pointer.current.x * 0.5 + (reduced ? 0.3 : t * 0.16 + sp * 1.45);
      rootRef.current.rotation.x =
        -pointer.current.y * 0.32 + 0.15 + sp * 0.35;
      const scaleBoost = 1 + sp * 0.18;
      rootRef.current.scale.setScalar(scaleBoost);
    }

    if (!reduced) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z = t * 0.14 + sp * 0.9;
      }
      if (midRingRef.current) {
        midRingRef.current.rotation.x = t * 0.22 + 0.9;
        midRingRef.current.rotation.y = t * 0.12 - sp * 0.8;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.y = -t * 0.34;
        innerRingRef.current.rotation.x = t * 0.18;
      }
      if (innerCageRef.current) {
        innerCageRef.current.rotation.y = -t * 0.25;
        innerCageRef.current.rotation.z = t * 0.14;
      }
      if (outerCageRef.current) {
        outerCageRef.current.rotation.y = t * 0.08;
        outerCageRef.current.rotation.x = -t * 0.06;
      }
    }
  });

  return (
    <>
      <CyberHorizonGrid reduced={reduced} />

      <group ref={rootRef}>
        <Float
          speed={reduced ? 0 : 1.6}
          rotationIntensity={reduced ? 0 : 0.14}
          floatIntensity={reduced ? 0 : 0.28}
        >
          {/* 1. Custom GLSL Morphing Obsidian Core */}
          <mesh>
            <icosahedronGeometry args={[1.05, 5]} />
            <shaderMaterial
              uniforms={coreUniforms}
              vertexShader={CORE_VERTEX}
              fragmentShader={CORE_FRAGMENT}
              transparent
            />
          </mesh>

          {/* 2. Inner Coral Geodesic Wireframe Cage */}
          <mesh ref={innerCageRef} scale={1.52}>
            <octahedronGeometry args={[1, 1]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            <Edges threshold={1} color="#FF5733" opacity={0.55} transparent />
          </mesh>

          {/* 3. Outer Electric Cyan Faceted Cage */}
          <mesh ref={outerCageRef} scale={1.92}>
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            <Edges threshold={1} color="#00F0FF" opacity={0.34} transparent />
          </mesh>

          {/* 4. Primary Machined Gyroscopic Ring + Coral Calibration Ticks */}
          <group rotation={[1.18, 0.2, 0.16]}>
            <mesh ref={outerRingRef}>
              <torusGeometry args={[2.45, 0.022, 20, 96]} />
              <meshStandardMaterial
                color="#d4d4dc"
                metalness={0.94}
                roughness={0.2}
              />
              <instancedMesh ref={ticksRef} args={[undefined, undefined, 60]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial
                  color="#FF5733"
                  emissive="#FF5733"
                  emissiveIntensity={0.8}
                  metalness={0.5}
                  roughness={0.3}
                />
              </instancedMesh>
            </mesh>
          </group>

          {/* 5. Secondary Counter-Rotating Cyan Accent Ring */}
          <mesh ref={midRingRef}>
            <torusGeometry args={[2.05, 0.028, 16, 80]} />
            <meshStandardMaterial
              color="#1b1c26"
              emissive="#00F0FF"
              emissiveIntensity={0.18}
              metalness={0.88}
              roughness={0.32}
            />
          </mesh>

          {/* 6. Fast Inner Precision Ring */}
          <mesh ref={innerRingRef}>
            <torusGeometry args={[1.68, 0.014, 12, 64]} />
            <meshStandardMaterial
              color="#FF5733"
              emissive="#FF5733"
              emissiveIntensity={0.55}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>

          {/* 7. Instanced Orbital Nodes */}
          <instancedMesh ref={nodesRef} args={[undefined, undefined, 28]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#F4F4F6"
              emissive="#00F0FF"
              emissiveIntensity={0.75}
              metalness={0.8}
              roughness={0.2}
            />
          </instancedMesh>
        </Float>

        {/* 8. Ambient Volumetric Particle Field */}
        <points geometry={particleGeo} material={particleMat} />
      </group>
    </>
  );
}

function WebGLFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      <div className="relative w-[340px] h-[340px] md:w-[500px] md:h-[500px] [perspective:900px]">
        <div
          className="absolute inset-0 rounded-full border border-[#FF5733]/35 animate-radar"
          style={{ transform: "rotateX(65deg)" }}
        />
        <div
          className="absolute inset-8 rounded-full border border-[#00F0FF]/35 animate-radar"
          style={{ transform: "rotateX(-58deg) rotateY(22deg)", animationDirection: "reverse" }}
        />
        <div className="absolute inset-20 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(255,87,51,0.32),rgba(0,240,255,0.16)_52%,rgba(7,7,9,0.92)_100%)] blur-[1px]" />
      </div>
    </div>
  );
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function IntroCanvas3D({ scrollProgressRef }: IntroCanvas3DProps) {
  const softGl = useMemo(() => isSoftwareWebGL(), []);
  const reduced = useMemo(() => prefersReducedMotion(), []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <CanvasErrorBoundary fallback={<WebGLFallback />}>
        <Canvas
          camera={{ position: [0, 0.15, 6.9], fov: 42 }}
          dpr={softGl ? 1 : [1, 2]}
          gl={{
            antialias: !softGl,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
          }}
          style={{ background: "transparent" }}
        >
          <fog attach="fog" args={["#070709", 8.5, 22]} />
          <StudioEnvironment />
          <hemisphereLight args={["#00F0FF", "#1f100b", 0.55]} />
          <directionalLight position={[6, 7, 5]} intensity={2.1} color="#fff1e8" />
          <directionalLight position={[-6, -2, -3]} intensity={1.25} color="#00F0FF" />
          <pointLight position={[2.4, 1.4, 3]} intensity={2.8} color="#FF5733" distance={10} />
          <CinemaCore3D scrollProgressRef={scrollProgressRef} reduced={reduced} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
