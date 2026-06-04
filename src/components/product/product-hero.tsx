"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const themes = [
  { name: "Robotics", symbol: "ROBO" },
  { name: "AI", symbol: "AIIX" },
  { name: "Energy", symbol: "ENRG" },
  { name: "Infra", symbol: "INFR" },
  { name: "Semis", symbol: "SEMI" },
  { name: "Defense", symbol: "DFNS" },
  { name: "Space", symbol: "ORBI" },
];

const mobileThemePills = ["AI Robotics", "Energy", "Longevity", "Semis", "Space", "Defense", "Infra"];

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 iResolution;
  uniform float iTime;
  uniform float ripplePositions[20];
  uniform float rippleTimes[10];
  uniform int rippleCount;
  varying vec2 vUv;

  vec2 hash(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash(i + vec2(0.0, 0.0)), f), dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float calculateRipples(vec2 uv) {
    float rippleEffect = 0.0;
    for (int i = 0; i < 10; i++) {
      if (i >= rippleCount) break;
      vec2 ripplePos = vec2(ripplePositions[i * 2], ripplePositions[i * 2 + 1]);
      float rippleTime = rippleTimes[i];
      float dist = distance(uv, ripplePos);
      float radius = rippleTime;
      float ring = smoothstep(radius + 0.05, radius, dist) * smoothstep(radius - 0.05, radius, dist);
      float fade = 1.0 - smoothstep(0.0, 2.0, rippleTime);
      rippleEffect += ring * fade * (sin(dist * 15.0 - rippleTime * 8.0) * 0.5 + 0.5) * 0.3;
    }
    return rippleEffect;
  }

  vec3 palette(float t) {
    vec3 c0 = vec3(13.0, 13.0, 11.0) / 255.0;
    vec3 c1 = vec3(191.0, 255.0, 128.0) / 255.0;
    vec3 c2 = vec3(207.0, 216.0, 199.0) / 255.0;
    vec3 c3 = vec3(255.0) / 255.0;
    t = clamp(t, 0.0, 1.0) * 3.0;
    float f = smoothstep(0.0, 1.0, fract(t));
    if (t < 1.0) return mix(c0, c1, f);
    if (t < 2.0) return mix(c1, c2, f);
    return mix(c2, c3, f);
  }

  void main() {
    vec2 uv = (vUv * iResolution.xy - 0.5 * iResolution.xy) / iResolution.y;
    vec2 p = uv;
    p += vec2(
      noise(p * 0.5 + vec2(iTime * 0.24, 0.0)),
      noise(p * 0.5 + vec2(0.0, iTime * 0.2))
    ) * 1.2;
    p += snoise(vec3(p * 2.0, iTime * 0.15)) * 1.55;

    float arch = 1.0 - length(p) * 0.5;
    float wave = sin(p.x * 3.0 + iTime * 0.6) * 0.5 * arch;
    wave += sin(p.x * 5.0 - iTime * 0.4) * 0.3 * arch;
    wave += sin(p.y * 4.0 + iTime * 0.42) * 0.15;
    wave += -pow(p.x, 2.0) * 0.2;
    wave *= (sin(iTime * 0.5) * 0.1 + 0.9) * 0.3;

    float ripples = calculateRipples(uv);
    float gradientPos = smoothstep(0.0, 1.0, clamp(1.0 - (vUv.y + wave * 0.3 + ripples * 0.2), 0.0, 1.0));
    vec3 color = palette(gradientPos);
    color += vec3(0.74, 1.0, 0.5) * ripples * 0.32;

    float grain = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453 + iTime * 2.0);
    color = mix(color, color + grain * (1.0 - color), 0.035);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function ProductHero() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const bubblesRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useLayoutEffect(() => {
    const words = wordRefs.current.filter(Boolean);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      gsap.set(words, { autoAlpha: 1, x: 0, y: 0 });
      return;
    }

    gsap.set(words, { autoAlpha: 0, x: -28, y: 20 });

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.to(words, {
      autoAlpha: 1,
      x: 0,
      y: 0,
      duration: 1,
      stagger: 0.12,
    }, 0.16);

    return () => {
      timeline.kill();
    };
  }, []);

  useEffect(() => {
    const container = canvasContainerRef.current;
    const hero = heroRef.current;
    const bubbles = bubblesRef.current;
    if (!container || !hero || !bubbles) return;

    let disposed = false;
    let renderer: { domElement: HTMLCanvasElement; setPixelRatio: (ratio: number) => void; setSize: (width: number, height: number) => void; render: (scene: unknown, camera: unknown) => void; dispose: () => void } | null = null;
    let material: { dispose: () => void } | null = null;
    let geometry: { dispose: () => void } | null = null;
    const ripples: Array<{ x: number; y: number; startTime: number }> = [];
    const positionsBuffer = new Float32Array(20);
    const timesBuffer = new Float32Array(10);
    let uniforms: {
      iTime: { value: number };
      iResolution: { value: { set: (width: number, height: number, depth: number) => void } };
      ripplePositions: { value: Float32Array };
      rippleTimes: { value: Float32Array };
      rippleCount: { value: number };
    } | null = null;
    let frameId = 0;
    let demoTimer = 0;

    const isDesktopInteractive = () => window.matchMedia("(min-width: 768px)").matches;

    const spawn = (x: number, y: number) => {
      if (!isDesktopInteractive()) return;

      ripples.push({ x, y, startTime: uniforms?.iTime.value ?? 0 });
      while (ripples.length > 10) ripples.shift();

      const theme = themes[Math.floor(Math.random() * themes.length)];
      const bubble = document.createElement("div");
      const dot = document.createElement("span");
      const name = document.createElement("span");
      const symbol = document.createElement("span");

      dot.className = "product-theme-bubble-dot";
      name.textContent = theme.name;
      symbol.className = "product-theme-bubble-meta";
      symbol.textContent = theme.symbol;

      Object.assign(bubble.style, {
        position: "fixed",
        left: `${x}px`,
        top: `${y}px`,
        zIndex: "4",
        display: "inline-flex",
        alignItems: "center",
        gap: "18px",
        minWidth: "2vw",
        padding: "0.8vw 1.2vw 0.8vw 1.2vw",
        borderRadius: "999px",
        background: "rgba(13, 20, 10, 0.86)",
        border: "1px solid rgba(191, 255, 128, 0.38)",
        backdropFilter: "blur(22px) saturate(150%)",
        color: "#fff",
        fontWeight: "500",
        fontSize: "1vw",
        letterSpacing: "-0.03em",
        boxShadow:
          "0 18px 46px rgba(10, 18, 7, 0.5), 0 0 0 8px rgba(191, 255, 128, 0.08), 0 0 42px rgba(191, 255, 128, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        transform: "translate(-50%, -50%) scale(0.4)",
        opacity: "0",
      });

      Object.assign(dot.style, {
        width: "15px",
        height: "15px",
        flex: "none",
        borderRadius: "999px",
        background: "#bfff80",
        boxShadow: "0 0 14px rgba(191, 255, 128, 0.95), 0 0 0 7px rgba(191, 255, 128, 0.08)",
      });

      Object.assign(symbol.style, {
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
        fontSize: "0.8vw",
        fontWeight: "700",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "rgba(191, 255, 128, 0.82)",
      });

      bubble.append(dot, name, symbol);
      bubble.style.left = `${x}px`;
      bubble.style.top = `${y}px`;
      bubbles.appendChild(bubble);

      const animation = bubble.animate(
        [
          { opacity: 0, transform: "translate(-50%, -50%) scale(0.4)" },
          { opacity: 1, transform: "translate(-50%, calc(-50% - 6px)) scale(1.08)", offset: 0.08 },
          { opacity: 1, transform: "translate(-50%, calc(-50% - 14px)) scale(1)", offset: 0.18 },
          { opacity: 1, transform: "translate(-50%, calc(-50% - 80px)) scale(0.98)", offset: 0.78 },
          { opacity: 0, transform: "translate(-50%, calc(-50% - 130px)) scale(0.94)" },
        ],
        { duration: 2400, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );

      animation.onfinish = () => bubble.remove();
    };

    const startScene = async () => {
      const THREE = (await import("three")) as any;
      if (disposed) return;

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const webglRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer = webglRenderer;
      webglRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      webglRenderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(webglRenderer.domElement);

      uniforms = {
        iTime: { value: 0 },
        iResolution: { value: new THREE.Vector3(window.innerWidth, window.innerHeight, 1) },
        ripplePositions: { value: new Float32Array(20) },
        rippleTimes: { value: new Float32Array(10) },
        rippleCount: { value: 0 },
      };

      material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
      geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const clock = new THREE.Clock();

      const animate = () => {
        if (!renderer || !uniforms) return;
        frameId = window.requestAnimationFrame(animate);
        const time = clock.getElapsedTime();
        uniforms.iTime.value = time;

        let active = 0;
        for (const ripple of ripples) {
          if (active >= 10) break;
          const age = time - ripple.startTime;
          if (age > 2) continue;
          positionsBuffer[active * 2] = (ripple.x - window.innerWidth * 0.5) / window.innerHeight;
          positionsBuffer[active * 2 + 1] = -((ripple.y - window.innerHeight * 0.5) / window.innerHeight);
          timesBuffer[active] = age;
          active += 1;
        }

        uniforms.ripplePositions.value = positionsBuffer;
        uniforms.rippleTimes.value = timesBuffer;
        uniforms.rippleCount.value = active;
        renderer.render(scene, camera);
      };

      animate();
      if (isDesktopInteractive()) {
        demoTimer = window.setTimeout(() => spawn(window.innerWidth * 0.5, window.innerHeight * 0.55), 1200);
      }
    };

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
    };

    const isInHero = (clientX: number, clientY: number) => {
      const rect = hero.getBoundingClientRect();
      return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
    };

    const handlePointer = (event: MouseEvent | TouchEvent) => {
      if (!isDesktopInteractive()) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button")) return;
      const point = "touches" in event ? event.touches[0] : event;
      if (!point || !isInHero(point.clientX, point.clientY)) return;
      spawn(point.clientX, point.clientY);
    };

    const handleResize = () => {
      renderer?.setSize(window.innerWidth, window.innerHeight);
      uniforms?.iResolution.value.set(window.innerWidth, window.innerHeight, 1);
    };

    void startScene();
    window.addEventListener("click", handlePointer);
    window.addEventListener("touchstart", handlePointer, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      window.clearTimeout(demoTimer);
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("click", handlePointer);
      window.removeEventListener("touchstart", handlePointer);
      window.removeEventListener("resize", handleResize);
      material?.dispose();
      geometry?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <section ref={heroRef} className="relative isolate flex min-h-screen overflow-hidden bg-[#0d0d0b] text-white">
      <div ref={canvasContainerRef} className="pointer-events-none fixed inset-0 z-0" />
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-[0.18] mix-blend-overlay product-grain" />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(80%_60%_at_50%_50%,transparent_30%,rgba(13,13,11,0.42)_100%),linear-gradient(180deg,rgba(13,13,11,0.25)_0%,transparent_18%,transparent_70%,rgba(13,13,11,0.55)_100%)]" />

      <div className="pointer-events-none absolute left-0 top-1/2 z-[3] hidden -translate-y-1/2 flex-col gap-[22px] py-[18px] lg:flex">
        {Array.from({ length: 9 }).map((_, index) => (
          <span key={index} className={`block h-px ${index % 3 === 2 ? "w-[22px] bg-[#bfff80]" : "w-[14px] bg-white/30"}`} />
        ))}
      </div>

      <div className="relative z-[2] flex min-h-screen w-full flex-col">
        <div className="flex flex-1 items-center justify-center px-6 pb-[20vw]
         md:pt-32 text-center lg:px-10 lg:pt-[8vw] lg:pb-[1vw]">
          <div>
           
            <h1 className="select-none whitespace-nowrap font-main text-[6.8vw] font-medium leading-none
            tracking-[-0.055em] text-black drop-shadow-[0_4px_60px_rgba(255,255,255,0.22)] md:text-[6vw] lg:text-[5vw]">
              <span ref={(element) => { wordRefs.current[0] = element; }} className="product-word inline-block">Explore</span>{" "}
              <span ref={(element) => { wordRefs.current[1] = element; }} className="product-word inline-block">and</span>{" "}
              <span ref={(element) => { wordRefs.current[2] = element; }} className="product-word inline-block">Trade</span>{" "}
              <span ref={(element) => { wordRefs.current[3] = element; }} className="product-word inline-block">Theme</span>{" "}
              <span ref={(element) => { wordRefs.current[4] = element; }} className="product-word inline-block">ETP</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[40vw] xs:bottom-[20vw] z-[3] flex flex-wrap justify-center gap-x-3 gap-y-2 px-[4vw] md:hidden">
        {mobileThemePills.map((theme) => (
          <span
            key={theme}
            className="rounded-full border-[0.75px] border-[#FFFFFF1A] bg-[#FFFFFF0F] px-[3vw] py-2 text-[3.5vw] font-medium leading-none tracking-[-0.02em] text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[14px]"
          >
            {theme}
          </span>
        ))}
      </div>

      <div ref={bubblesRef} className="pointer-events-none fixed inset-0 z-[4] overflow-hidden" />

      <style jsx global>{`
        .product-grain {
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>");
        }
        .product-word {
          visibility: hidden;
          will-change: transform, opacity;
        }
        .product-eyebrow::before,
        .product-eyebrow::after {
          content: "";
          width: 18px;
          height: 1px;
          background: rgba(255, 255, 255, 0.4);
        }
        .product-theme-bubble {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 18px;
          min-width: 242px;
          padding: 22px 30px 22px 27px;
          border-radius: 999px;
          background: rgba(13, 20, 10, 0.86);
          border: 1px solid rgba(191, 255, 128, 0.38);
          backdrop-filter: blur(22px) saturate(150%);
          color: #fff;
          font-weight: 500;
          font-size: clamp(24px, 2.4vw, 32px);
          letter-spacing: -0.03em;
          box-shadow:
            0 18px 46px rgba(10, 18, 7, 0.5),
            0 0 0 8px rgba(191, 255, 128, 0.08),
            0 0 42px rgba(191, 255, 128, 0.24),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
          white-space: nowrap;
          transform: translate(-50%, -50%);
          animation: product-bubble-pop 2400ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .product-theme-bubble-dot {
          width: 15px;
          height: 15px;
          flex: none;
          border-radius: 999px;
          background: #bfff80;
          box-shadow:
            0 0 14px rgba(191, 255, 128, 0.95),
            0 0 0 7px rgba(191, 255, 128, 0.08);
        }
        .product-theme-bubble-meta {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
          font-size: clamp(18px, 1.7vw, 22px);
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(191, 255, 128, 0.82);
        }
        @keyframes product-bubble-pop {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.4);
          }
          8% {
            opacity: 1;
            transform: translate(-50%, calc(-50% - 6px)) scale(1.08);
          }
          18% {
            transform: translate(-50%, calc(-50% - 14px)) scale(1);
          }
          78% {
            opacity: 1;
            transform: translate(-50%, calc(-50% - 80px)) scale(0.98);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, calc(-50% - 130px)) scale(0.94);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .product-word,
          .product-theme-bubble {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
