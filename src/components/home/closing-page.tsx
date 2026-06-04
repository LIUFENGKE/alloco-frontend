"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowRight } from "lucide-react";

const COLUMNS = 54;
const ROWS = 70;
const SEPARATION = 112;
const WAVE_LIFT = 154;

export default function ClosingPage() {
  const hostRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const section = sectionRef.current;

    if (!host || !section) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(59, 1, 1, 15000);
    camera.position.set(0, 292, 1120);
    camera.lookAt(0, -12, -1480);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const total = COLUMNS * ROWS;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);
    let positionIndex = 0;

    for (let column = 0; column < COLUMNS; column += 1) {
      for (let row = 0; row < ROWS; row += 1) {
        positions[positionIndex * 3] = column * SEPARATION - ((COLUMNS - 1) * SEPARATION) / 2;
        positions[positionIndex * 3 + 1] = 0;
        positions[positionIndex * 3 + 2] = row * SEPARATION - ((ROWS - 1) * SEPARATION) / 2;
        colors[positionIndex * 3] = 0.608;
        colors[positionIndex * 3 + 1] = 1;
        colors[positionIndex * 3 + 2] = 0.212;
        positionIndex += 1;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 6.8,
      opacity: 0.88,
      sizeAttenuation: true,
      transparent: true,
      vertexColors: true,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const renderWave = (phase: number) => {
      let index = 0;

      for (let column = 0; column < COLUMNS; column += 1) {
        for (let row = 0; row < ROWS; row += 1) {
          positions[index * 3 + 1] =
            WAVE_LIFT +
            Math.sin((column + phase) * 0.29) * 34 +
            Math.sin((row + phase) * 0.42) * 31;
          index += 1;
        }
      }

      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const resizeRenderer = () => {
      const width = section.clientWidth;
      const height = section.clientHeight;
    
      if (!width || !height) {
        return;
      }
    
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderWave(phase);
    };

    let phase = 0;
    let frameId = 0;
    let visible = false;

    const animate = () => {
      if (!visible || prefersReducedMotion) {
        frameId = 0;
        return;
      }

      renderWave(phase);
      phase += 0.038;
      frameId = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
          if (prefersReducedMotion) {
            renderWave(phase);
          } else if (!frameId) {
            frameId = window.requestAnimationFrame(animate);
          }
        } else if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      },
      { threshold: 0.05 },
    );
    const resizeObserver = new ResizeObserver(resizeRenderer);

    resizeRenderer();
    observer.observe(section);
    resizeObserver.observe(section);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.cancelAnimationFrame(frameId);
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-reveal="section"
      className="relative flex min-h-[40vw] items-center justify-center overflow-hidden bg-[#060606] px-6 py-[clamp(5rem,9vw,8rem)] text-white"
    >
    <div
      ref={hostRef}
      aria-hidden="true"
      className="absolute left-0 top-1/2 h-[170%] w-full -translate-y-1/2 opacity-80"
    />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_2%,rgba(6,6,6,0.12)_47%,rgba(6,6,6,0.56)_100%)]" />

      <div className="relative z-10 flex translate-y-[clamp(10px,3vh,30px)] flex-col items-center text-center">
        <h2 className="text-[7.9vw] md:text-[clamp(2.15rem,4.55vw,4.8rem)] font-semibold leading-[1.08]">
        Shape The Future With Your Creativity
        </h2>

        <div className="mt-[clamp(1.8rem,2.6vw,2.4rem)] flex flex-wrap justify-center gap-[clamp(12px,1.3vw,16px)]">
        <Link
          href="https://app.allocofi.com"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex h-[14vw] md:h-[clamp(56px,4.6vw,68px)] min-w-[clamp(205px,17vw,240px)] items-center justify-center gap-5 rounded-full bg-[#A7FF41] md:px-7 px-[20vw] text-[4.6vw] md:text-[clamp(0.98rem,1.15vw,1.08rem)] font-semibold text-black transition-transform duration-300 hover:scale-[1.035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A7FF41]"
        >
          Start My Idea
          <ArrowRight
            aria-hidden="true"
            className="h-[clamp(18px,1.25vw,22px)] w-[clamp(18px,1.25vw,22px)] transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={2.4}
          />
        </Link>
          <Link
            href="#top"
            className="inline-flex  h-[14vw] md:h-[clamp(56px,4.6vw,68px)] min-w-[clamp(205px,17vw,240px)] items-center justify-center rounded-full border border-white/25 bg-white/[0.035]  md:px-7 px-[28vw]  text-[4.6vw] md:text-[clamp(0.98rem,1.15vw,1.08rem)] font-semibold text-white/78 shadow-[0_14px_35px_rgba(0,0,0,0.42)] transition-colors duration-300 hover:border-white/50 hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Back to top
          </Link>
        </div>
      </div>
    </section>
  );
}
