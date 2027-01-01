import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uRes;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);

    float n = noise(p * 3.2 + uTime * 0.08);
    float n2 = noise(p * 7.0 - uTime * 0.05);

    vec3 base = mix(vec3(0.96, 0.97, 0.99), vec3(0.90, 0.93, 0.98), uv.y);
    vec3 ice = vec3(0.55, 0.72, 1.0);
    vec3 lilac = vec3(0.72, 0.64, 1.0);

    float dist = length(p - m);
    float spot = smoothstep(0.85, 0.0, dist);
    float ring = smoothstep(0.08, 0.0, abs(dist - 0.22 - 0.02 * sin(uTime)));

    vec2 gridUv = uv * vec2(uRes.x / 42.0, uRes.y / 42.0);
    vec2 g = abs(fract(gridUv) - 0.5);
    float grid = 1.0 - smoothstep(0.46, 0.5, max(g.x, g.y));
    grid *= 0.08 + spot * 0.18;

    float scan = 0.035 * sin((uv.y + uTime * 0.04) * 180.0);
    float flow = n * 0.08 + n2 * 0.04;

    vec3 col = base;
    col += ice * spot * 0.22;
    col += lilac * ring * 0.18;
    col += vec3(grid);
    col += scan;
    col += flow * ice;

    float vignette = smoothstep(1.15, 0.35, length(uv - 0.5));
    col *= mix(0.96, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`

function ShaderPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [size.height, size.width],
  )

  useFrame(({ clock, pointer }) => {
    if (!mat.current) return
    mat.current.uniforms.uTime.value = clock.elapsedTime
    mat.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5),
      0.08,
    )
    mat.current.uniforms.uRes.value.set(size.width, size.height)
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}

function Particles() {
  const ref = useRef<THREE.Points>(null)
  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 420 : 900
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [])
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.elapsedTime * 0.03 + pointer.x * 0.2
    ref.current.rotation.x = pointer.y * 0.12
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.028}
        color="#7aa7ff"
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}

export default function BackgroundScene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas dpr={[1, 1.35]} gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }} camera={{ position: [0, 0, 6] }}>
        <ShaderPlane />
      </Canvas>
      <div className="absolute inset-0">
        <Canvas dpr={[1, 1.2]} camera={{ position: [0, 0, 6], fov: 50 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
          <Particles />
        </Canvas>
      </div>
    </div>
  )
}
