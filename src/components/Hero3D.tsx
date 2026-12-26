import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { createWorld, World } from "@/three/room";
import { toggleTheme, isDark } from "@/lib/theme";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const BASE_THETA = 0;
const BASE_PHI = 1.42;
const TARGET = new THREE.Vector3(0, 1.05, 0);

const Hero3D = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<World | null>(null);
  const [ready, setReady] = useState(false);
  const [grabbing, setGrabbing] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(isDark());
    const onChange = (e: Event) => setDark((e as CustomEvent<{ dark: boolean }>).detail.dark);
    window.addEventListener("themechange", onChange);
    return () => window.removeEventListener("themechange", onChange);
  }, []);

  useEffect(() => {
    worldRef.current?.setTheme(dark);
  }, [dark]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.innerWidth < 768;

    const world = createWorld();
    worldRef.current = world;
    world.setTheme(isDark());

    const renderer = new THREE.WebGLRenderer({ antialias: !small, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.25 : 1.5));
    renderer.shadowMap.enabled = !coarse;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";

    let radius = 3.4;

    const sizes = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      const aspect = w / h;
      world.camera.aspect = aspect;
      if (aspect < 1) {
        world.camera.fov = 62;
        radius = 4.3;
      } else if (aspect < 1.3) {
        world.camera.fov = 48;
        radius = 3.7;
      } else {
        world.camera.fov = 42;
        radius = 3.4;
      }
      world.camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    sizes();
    const ro = new ResizeObserver(sizes);
    ro.observe(mount);

    let theta = BASE_THETA;
    let phi = BASE_PHI;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const pointer = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      setGrabbing(true);
      try {
        mount.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      e.preventDefault();
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
      if (dragging) {
        theta = clamp(theta - (e.clientX - lastX) * 0.005, -0.95, 0.95);
        phi = clamp(phi - (e.clientY - lastY) * 0.005, 0.98, 1.56);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onPointerUp = () => {
      dragging = false;
      setGrabbing(false);
    };

    mount.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    let running = true;
    let rafId = 0;
    let last = performance.now();
    const start = last;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const elapsed = (now - start) / 1000;

      if (!dragging) {
        const desiredTheta = clamp(
          BASE_THETA + pointer.x * 0.22 + Math.sin(elapsed * 0.22) * 0.05,
          -0.95,
          0.95
        );
        const desiredPhi = clamp(
          BASE_PHI + pointer.y * 0.12 + Math.cos(elapsed * 0.18) * 0.03,
          0.98,
          1.56
        );
        theta += (desiredTheta - theta) * 0.06;
        phi += (desiredPhi - phi) * 0.06;
      }

      const s = {
        x: radius * Math.sin(phi) * Math.sin(theta),
        y: radius * Math.cos(phi),
        z: radius * Math.sin(phi) * Math.cos(theta),
      };
      world.camera.position.set(
        TARGET.x + s.x,
        TARGET.y + s.y + Math.sin(elapsed * 0.4) * 0.015,
        TARGET.z + s.z
      );
      world.camera.lookAt(TARGET);

      world.update(dt, elapsed);
      renderer.render(world.scene, world.camera);
      if (running) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // pause rendering when the hero scrolls out of view (big perf win)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!running) {
            running = true;
            last = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        } else {
          running = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );
    io.observe(mount);

    const timer = window.setTimeout(() => setReady(true), 900);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      mount.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  const scrollTo = (id: string) => () =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className={`relative h-[100svh] w-full overflow-hidden ${dark ? "bg-[#12081f]" : "bg-[#f5e0ec]"}`}
    >
      <div
        ref={mountRef}
        className={`absolute inset-0 select-none ${grabbing ? "cursor-grabbing" : "cursor-grab"}`}
        style={{ touchAction: "none" }}
      />

      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="flex items-start justify-between px-4 pt-4 md:px-[var(--gut)] md:pt-6">
          <p className={`text-base font-semibold ${dark ? "text-white" : "text-[#0e1a2b]"} drop-shadow md:text-xl`}>
            👋 hey, I&apos;m Sravya
          </p>
          <div className="flex items-center gap-2">
            <span className="pill pointer-events-auto">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="hidden sm:inline">Open to work</span>
            </span>
            <button className="pill pointer-events-auto" onClick={toggleTheme}>
              {dark ? "☀ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>

        <div className="absolute bottom-[12vh] left-4 right-4 max-w-xl md:left-[var(--gut)] md:right-auto md:bottom-[16vh]">
          <h1 className={`text-[clamp(1.75rem,7vw,3.4rem)] font-extrabold leading-[1.02] tracking-tight ${dark ? "text-white" : "text-[#0e1a2b]"} drop-shadow-[0_4px_30px_rgba(0,0,0,0.35)]`}>
            Developing so nothing{" "}
            <span className="font-serif italic font-normal">rage quits.</span>
          </h1>
          <p className={`mt-3 max-w-md text-sm font-medium ${dark ? "text-white/80" : "text-[#0e1a2b]/70"} drop-shadow md:text-lg`}>
            Full-stack developer. IoT tinkerer who Googled her way here.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 md:mt-5">
            <button
              className="pill pointer-events-auto !bg-white !text-[#13233A] hover:!bg-white/90"
              onClick={scrollTo("projects")}
            >
              See the work ↗
            </button>
            <button className="pill pointer-events-auto" onClick={scrollTo("contact")}>
              Say hi
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-[var(--gut)] hidden items-center gap-2 text-sm text-white/60 sm:flex">
          <span className={`pill pointer-events-auto ${dark ? "!bg-black/40 text-white/90" : "!bg-white/70 text-[#0e1a2b]"}`}>
            <span className="inline-block animate-bounce">↓</span>
            <span>scroll to explore</span>
          </span>
        </div>
        <p className={`absolute bottom-9 right-[var(--gut)] hidden text-sm ${dark ? "text-white/45" : "text-[#0e1a2b]/50"} md:block`}>
          ✦ drag to look around
        </p>
      </div>

      <div
        className={`absolute inset-0 z-50 flex flex-col items-center justify-center ${dark ? "bg-[#12081f]" : "bg-[#f5e0ec]"} transition-opacity duration-700 ${
          ready ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <p className={`font-mono text-sm tracking-widest uppercase ${dark ? "text-white/60" : "text-[#0e1a2b]/60"}`}>booting the desk</p>
        <div className={`mt-4 h-1 w-52 overflow-hidden rounded-full ${dark ? "bg-white/10" : "bg-black/10"}`}>
          <div className="h-full w-full origin-left animate-[loader_1s_ease-in-out_forwards] bg-[#ff8fb8]" />
        </div>
      </div>

      <style>{`@keyframes loader { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </section>
  );
};

export default Hero3D;
