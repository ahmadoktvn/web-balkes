"use client";

import { useEffect, useRef } from "react";

const BLADE_COUNT = 8;
const F_STOPS = ["f/3.5", "f/4.0", "f/5.6", "f/8.0", "f/11", "f/16"];
const REAR_BARREL_Z = [10, 12.5, 15, 17.5, 20];
const ZOOM_BARREL_Z = [23, 25.5, 28, 30.5, 33, 35.5, 38, 40.5];
const FRONT_BARREL_Z = [44, 47, 50, 53, 56, 59];

export function HeroCameraLens() {
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const zoomRingRef = useRef<HTMLDivElement>(null);
  const frontSpecRingRef = useRef<HTMLDivElement>(null);
  const lensGlassRef = useRef<HTMLDivElement>(null);
  const cursorLightRef = useRef<HTMLDivElement>(null);
  const causticRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const fStopRef = useRef<HTMLSpanElement>(null);
  const bladeRefs = useRef<Array<SVGGElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    let tiltX = 8;
    let tiltY = -22;
    let targetTiltX = 8;
    let targetTiltY = -22;

    let lightX = 0;
    let lightY = 0;
    let targetLightX = 0;
    let targetLightY = 0;
    let lightOpacity = 0;
    let targetLightOpacity = 0;

    let rafId = 0;
    let lastFStopText = "f/3.5";

    const updateFrame = () => {
      tiltX += (targetTiltX - tiltX) * 0.14;
      tiltY += (targetTiltY - tiltY) * 0.14;
      lightX += (targetLightX - lightX) * 0.22;
      lightY += (targetLightY - lightY) * 0.22;
      lightOpacity += (targetLightOpacity - lightOpacity) * 0.18;

      const scrollY = window.scrollY;
      const clamped = Math.min(Math.max(scrollY, 0), 540);
      const t = clamped / 540;
      const closure = prefersReduced ? 0 : Math.sin(t * Math.PI);

      if (rigRef.current) {
        const scrollPitch = prefersReduced ? 0 : closure * 4;
        rigRef.current.style.transform = `rotateX(${(tiltX - scrollPitch).toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      }

      if (zoomRingRef.current) {
        const rot = prefersReduced ? 0 : (scrollY * 0.14) % 360;
        zoomRingRef.current.style.transform = `translate3d(-50%, -50%, 41px) rotate(${rot.toFixed(2)}deg)`;
      }

      if (frontSpecRingRef.current) {
        const rot = prefersReduced ? 0 : (-scrollY * 0.18) % 360;
        frontSpecRingRef.current.style.transform = `translate3d(-50%, -50%, 63px) rotate(${rot.toFixed(2)}deg)`;
      }

      if (cursorLightRef.current) {
        cursorLightRef.current.style.transform = `translate3d(${lightX.toFixed(1)}px, ${lightY.toFixed(1)}px, 0)`;
        cursorLightRef.current.style.opacity = lightOpacity.toFixed(2);
      }

      if (causticRef.current) {
        const cx = (-lightX * 0.45 - tiltY * 0.35).toFixed(1);
        const cy = (-lightY * 0.45 + tiltX * 0.35).toFixed(1);
        causticRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        causticRef.current.style.opacity = (0.35 + lightOpacity * 0.55).toFixed(2);
      }

      if (reticleRef.current) {
        const scale = 1 - closure * 0.16;
        reticleRef.current.style.transform = `translate3d(-50%, -50%, 76px) scale(${scale.toFixed(3)})`;
        reticleRef.current.style.opacity = `${(0.35 + closure * 0.65).toFixed(2)}`;
      }

      const bladeAngle = closure * 50;
      for (let i = 0; i < BLADE_COUNT; i++) {
        const blade = bladeRefs.current[i];
        if (blade) {
          blade.style.transform = `rotate(${bladeAngle.toFixed(2)}deg)`;
        }
      }

      if (fStopRef.current) {
        const idx = Math.min(
          F_STOPS.length - 1,
          Math.round(closure * (F_STOPS.length - 1))
        );
        const nextText = F_STOPS[idx];
        if (nextText !== lastFStopText) {
          lastFStopText = nextText;
          fStopRef.current.textContent = nextText;
        }
      }

      const needsMoreFrames =
        Math.abs(targetTiltX - tiltX) > 0.05 ||
        Math.abs(targetTiltY - tiltY) > 0.05 ||
        Math.abs(targetLightX - lightX) > 0.1 ||
        Math.abs(targetLightY - lightY) > 0.1 ||
        Math.abs(targetLightOpacity - lightOpacity) > 0.02;

      if (needsMoreFrames) {
        rafId = requestAnimationFrame(updateFrame);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFrame);
    };

    const onScroll = () => scheduleUpdate();

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 32 - 18;
      targetTiltX = -ny * 22 + 7;

      if (lensGlassRef.current) {
        const glassRect = lensGlassRef.current.getBoundingClientRect();
        const lx = e.clientX - (glassRect.left + glassRect.width / 2);
        const ly = e.clientY - (glassRect.top + glassRect.height / 2);
        const dist = Math.hypot(lx, ly);
        const maxRadius = glassRect.width * 0.52;
        const clampScale = dist > maxRadius ? maxRadius / dist : 1;
        targetLightX = lx * clampScale;
        targetLightY = ly * clampScale;
        targetLightOpacity = dist < glassRect.width * 1.45 ? 1 : 0.3;
      }

      scheduleUpdate();
    };

    const onPointerLeave = () => {
      targetTiltX = 8;
      targetTiltY = -22;
      targetLightX = 0;
      targetLightY = 0;
      targetLightOpacity = 0;
      scheduleUpdate();
    };

    updateFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    const stageEl = stageRef.current;
    if (!prefersReduced && hasFinePointer && stageEl) {
      stageEl.addEventListener("pointermove", onPointerMove, { passive: true });
      stageEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      if (stageEl) {
        stageEl.removeEventListener("pointermove", onPointerMove);
        stageEl.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[490px] select-none py-4"
    >
      {/* Spotlight Circle Framing the Camera */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[310px] w-[310px] sm:h-[380px] sm:w-[380px] rounded-full border border-gold/25 bg-[radial-gradient(circle,rgba(234,179,8,0.12)_0%,rgba(234,179,8,0.03)_50%,transparent_72%)]" />
      </div>

      {/* 3D Perspective Stage (DSLR Proportions 318 x 206 x 64) */}
      <div className="relative flex items-center justify-center [perspective:1050px] h-[305px] sm:h-[365px]">
        <div className="scale-[0.82] sm:scale-100 origin-center [transform-style:preserve-3d]">
          <div
            ref={rigRef}
            className="relative w-[318px] h-[206px] [transform-style:preserve-3d]"
            style={{ transform: "rotateX(8deg) rotateY(-22deg)" }}
          >
            {/* Floor Drop Shadow */}
            <div
              className="absolute inset-x-3 -bottom-11 h-16 rounded-full bg-black/90 blur-xl"
              style={{ transform: "translate3d(0, 14px, -32px) rotateX(90deg)" }}
            />

            {/* ======================================= */}
            {/* 1. 3D MATTE BLACK DSLR BODY (64px DEEP) */}
            {/* ======================================= */}

            {/* Back Plate (Z = -64px) */}
            <div
              className="absolute inset-0 rounded-[26px] border border-white/10 bg-[#050507]"
              style={{ transform: "translateZ(-64px)" }}
            />

            {/* Left Side Wall (64px deep) */}
            <div
              className="absolute top-[22px] left-0 w-[64px] h-[162px] rounded-l-lg border border-white/15 bg-gradient-to-r from-[#09090C] via-[#17171D] to-[#24242D]"
              style={{ transform: "translate3d(-32px, 0, -32px) rotateY(-90deg)" }}
            >
              {/* Recessed Strap Eyelet + Rubber Grip Seam */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full border border-white/25 bg-[#09090B] shadow-inner" />
              <div className="absolute inset-y-4 right-0 w-3 bg-white/[0.03]" />
            </div>

            {/* Right Side Wall (64px deep) */}
            <div
              className="absolute top-[22px] right-0 w-[64px] h-[162px] rounded-r-lg border border-white/15 bg-gradient-to-l from-[#060608] via-[#131318] to-[#1D1D24]"
              style={{ transform: "translate3d(32px, 0, -32px) rotateY(90deg)" }}
            >
              <div className="absolute top-6 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full border border-white/25 bg-[#09090B]" />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 h-10 w-6 rounded border border-white/12 bg-[#0A0A0D]" />
            </div>

            {/* Top Shoulder Plate (64px deep) */}
            <div
              className="absolute top-0 left-[22px] w-[274px] h-[64px] border border-white/18 bg-gradient-to-b from-[#2B2B35] via-[#1C1C23] to-[#121217]"
              style={{ transform: "translate3d(0, -32px, -32px) rotateX(90deg)" }}
            />

            {/* Bottom Base Plate with Tripod Socket Ring (64px deep) */}
            <div
              className="absolute bottom-0 left-[22px] w-[274px] h-[64px] border border-white/12 bg-[#08080A]"
              style={{ transform: "translate3d(0, 32px, -32px) rotateX(-90deg)" }}
            />

            {/* Main Sculpted Front Face Plate (Z = 0px) */}
            <div className="absolute inset-0 rounded-[26px] border border-white/18 bg-gradient-to-br from-[#282832] via-[#15151B] to-[#08080B] shadow-[0_26px_55px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.22)] overflow-hidden">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.25) 0.6px, transparent 0.6px)",
                  backgroundSize: "3px 3px",
                }}
              />
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/[0.08] to-transparent" />
            </div>

            {/* ======================================= */}
            {/* 2. 3D EXTRUDED SMALL BODY PARTS         */}
            {/* ======================================= */}

            {/* 3D Self-Timer / IR Sensor Dome (Left Cheek, Z = 4px) */}
            <div
              className="absolute left-[84px] top-[34px] h-[12px] w-[12px] rounded-full border border-white/25 bg-[radial-gradient(circle_at_35%_35%,#E4E4E7,#3F3F46_65%,#09090B)] shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ transform: "translateZ(4px)" }}
            />

            {/* 3D Flash Pop-Up Button & Bolt Icon (Right Cheek, Z = 4px) */}
            <div
              className="absolute right-[44px] top-[42px] h-[14px] w-[16px] rounded-[3px] border border-white/20 bg-gradient-to-b from-[#2E2E37] to-[#141418] flex items-center justify-center shadow-[0_2px_5px_rgba(0,0,0,0.9)]"
              style={{ transform: "translateZ(4px)" }}
            >
              <svg viewBox="0 0 12 16" fill="currentColor" className="h-2.5 w-2 text-ink-secondary">
                <path d="M7 0L0 9h5l-1 7 7-9H6l1-7z" />
              </svg>
            </div>

            {/* 3D Thick Beveled Model Badge Plate: BALKES 30D (Z = 5px) */}
            <div
              className="absolute right-[20px] top-[64px] [transform-style:preserve-3d]"
              style={{ transform: "translateZ(5px)" }}
            >
              <div
                className="absolute inset-0 rounded-[4px] bg-[#060608] border border-white/10"
                style={{ transform: "translateZ(-4px)" }}
              />
              <div className="relative rounded-[4px] border border-white/25 bg-gradient-to-b from-[#1E1E24] to-[#0B0B0E] px-2 py-1 text-center shadow-[0_4px_10px_rgba(0,0,0,0.9)]">
                <div className="text-[7px] font-bold tracking-wider text-ink-secondary leading-none">
                  BALKES
                </div>
                <div className="text-[9.5px] font-extrabold tracking-tight text-ink leading-tight">
                  30D
                </div>
              </div>
            </div>

            {/* 3D Protruding Side Port / Depth Grip Block (Z = 6px) */}
            <div
              className="absolute right-[50px] bottom-[54px] w-[20px] h-[24px] [transform-style:preserve-3d]"
              style={{ transform: "translateZ(6px)" }}
            >
              <div
                className="absolute top-0 right-0 w-[6px] h-[24px] bg-[#0B0B0E] border border-white/10"
                style={{ transform: "translate3d(3px, 0, -3px) rotateY(90deg)" }}
              />
              <div className="relative h-full w-full rounded-[5px] border border-white/20 bg-gradient-to-br from-[#2C2C36] to-[#111115] shadow-[0_4px_10px_rgba(0,0,0,0.9)]" />
            </div>

            {/* 3D Cylindrical Lens Release Button (2-step cylinder, Z = 4px & 7px) */}
            <div
              className="absolute right-[72px] bottom-[28px] h-[14px] w-[14px] rounded-full border border-white/15 bg-[#121216] shadow-md"
              style={{ transform: "translateZ(3px)" }}
            />
            <div
              className="absolute right-[74px] bottom-[30px] h-[10px] w-[10px] rounded-full border border-white/25 bg-gradient-to-br from-[#34343E] to-[#141418] shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
              style={{ transform: "translateZ(7px)" }}
            />

            {/* 3D Side Strap Lug Rings (Left & Right) */}
            <div
              className="absolute top-[46px] -left-[10px] w-[11px] h-[14px] rounded-l-full border border-white/30 bg-gradient-to-b from-[#D4D4DC] to-[#71717A] shadow-md"
              style={{ transform: "translateZ(-24px)" }}
            />
            <div
              className="absolute top-[46px] -right-[10px] w-[11px] h-[14px] rounded-r-full border border-white/30 bg-gradient-to-b from-[#A1A1AA] to-[#52525B] shadow-md"
              style={{ transform: "translateZ(-24px)" }}
            />

            {/* ======================================= */}
            {/* 3. MULTI-TIER 3D PENTAPRISM DOME        */}
            {/* ======================================= */}
            <div
              className="absolute left-[104px] -top-[36px] w-[116px] h-[44px] [transform-style:preserve-3d]"
              style={{ transform: "translateZ(-8px)" }}
            >
              {/* Back Prism Housing */}
              <div
                className="absolute inset-0 rounded-t-[44px] border border-white/12 bg-[#0D0D10]"
                style={{ transform: "translateZ(-36px)" }}
              />
              {/* Main Sculpted Arch */}
              <div className="absolute inset-0 rounded-t-[44px] border border-white/22 bg-gradient-to-b from-[#363642] via-[#202028] to-[#131318] shadow-[inset_0_2px_5px_rgba(255,255,255,0.22)]" />
              {/* Protruding Visor Brow + Nameplate (Z = +6px) */}
              <div
                className="absolute bottom-[4px] left-[12px] right-[12px] h-[22px] rounded-t-xl border border-white/20 bg-gradient-to-b from-[#2A2A34] to-[#15151B] flex items-center justify-center shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
                style={{ transform: "translateZ(6px)" }}
              >
                <span className="font-sans text-[12px] font-extrabold tracking-[0.15em] text-[#F4F4F5]">
                  BALKES
                </span>
              </div>
              {/* Top Hot-Shoe Crown */}
              <div
                className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[40px] h-[36px] rounded-[3px] border border-white/25 bg-gradient-to-b from-[#40404C] to-[#1B1B22]"
                style={{ transform: "translate3d(0, -15px, -18px) rotateX(90deg)" }}
              >
                <div className="mx-auto mt-1.5 h-5 w-6 rounded-sm border border-gold/45 bg-[#0D0D10]" />
              </div>
              {/* Prism Left & Right Flanks (36px deep) */}
              <div
                className="absolute top-[7px] left-[4px] w-[36px] h-[36px] rounded-tl-2xl border border-white/14 bg-[#1E1E25]"
                style={{ transform: "translate3d(-18px, 0, -18px) rotateY(-90deg)" }}
              />
              <div
                className="absolute top-[7px] right-[4px] w-[36px] h-[36px] rounded-tr-2xl border border-white/14 bg-[#121217]"
                style={{ transform: "translate3d(18px, 0, -18px) rotateY(90deg)" }}
              />
            </div>

            {/* ======================================= */}
            {/* 4. 3D SCULPTED HANDGRIP + SHUTTER + DIALS */}
            {/* ======================================= */}

            {/* 3D Protruding Ergonomic Handgrip Box (Z: 0 -> +26px) */}
            <div
              className="absolute top-[30px] -left-[4px] w-[66px] h-[168px] [transform-style:preserve-3d]"
              style={{ transform: "translateZ(0px)" }}
            >
              {/* Grip Left Side Wall (26px deep) */}
              <div
                className="absolute top-[14px] left-0 w-[26px] h-[140px] rounded-l-lg border border-white/12 bg-gradient-to-r from-[#141418] to-[#23232B]"
                style={{ transform: "translate3d(-13px, 0, 13px) rotateY(-90deg)" }}
              />
              {/* Grip Right Inner Wall Facing Lens (26px deep) */}
              <div
                className="absolute top-[14px] right-0 w-[26px] h-[140px] border border-black/80 bg-gradient-to-l from-[#070709] to-[#121216]"
                style={{ transform: "translate3d(13px, 0, 13px) rotateY(90deg)" }}
              />
              {/* Grip Bottom Wall */}
              <div
                className="absolute bottom-0 left-[8px] w-[50px] h-[26px] border border-white/10 bg-[#09090C]"
                style={{ transform: "translate3d(0, 13px, 13px) rotateX(-90deg)" }}
              />
              {/* Grip Front Cushion Face (Z = 26px) */}
              <div
                className="absolute inset-0 rounded-[22px] border border-white/18 bg-gradient-to-r from-[#2A2A34] via-[#17171D] to-[#0D0D10] shadow-[14px_12px_28px_rgba(0,0,0,0.88)] overflow-hidden"
                style={{ transform: "translateZ(26px)" }}
              >
                <div
                  className="absolute inset-x-1.5 top-8 bottom-2 rounded-2xl opacity-80"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.24) 0.9px, transparent 0.9px), radial-gradient(rgba(0,0,0,0.95) 1px, transparent 1px)",
                    backgroundSize: "4px 4px, 5px 5px",
                    backgroundPosition: "0 0, 2px 2px",
                  }}
                />
                <div className="absolute top-2 right-1.5 h-10 w-6 rounded-full bg-black/55 blur-[2px]" />
              </div>
            </div>

            {/* 3D Sloped Shutter Shoulder + 3-Step Cylindrical Shutter Button */}
            <div
              className="absolute top-[6px] left-[6px] w-[56px] h-[34px] rounded-t-[18px] border border-white/22 bg-gradient-to-b from-[#363641] to-[#1B1B22] flex items-center justify-center shadow-lg [transform-style:preserve-3d]"
              style={{ transform: "translate3d(0, 0, 14px) rotateX(20deg)" }}
            >
              <div
                className="h-[20px] w-[24px] rounded-full border border-white/25 bg-[#18181E] flex items-center justify-center [transform-style:preserve-3d]"
                style={{ transform: "translateZ(4px)" }}
              >
                <div
                  className="h-[14px] w-[18px] rounded-full border border-white/30 bg-gradient-to-b from-[#52525E] to-[#23232B] shadow-md"
                  style={{ transform: "translateZ(4px)" }}
                />
              </div>
            </div>

            {/* 3D Knurled Main Dial Wheel Behind Shutter */}
            {[0, 3, 6].map((z) => (
              <div
                key={`md-${z}`}
                className="absolute -top-[11px] left-[28px] w-[30px] h-[11px] rounded-t-md border border-white/20 bg-[repeating-linear-gradient(90deg,#3C3C46_0px,#3C3C46_2px,#141418_2px,#141418_4px)]"
                style={{ transform: `translateZ(${-4 - z}px)` }}
              />
            ))}

            {/* 3D Multi-Tier Tilted Mode Dial on Right Shoulder */}
            <div
              className="absolute -top-[14px] right-[26px] w-[44px] h-[20px] [transform-style:preserve-3d]"
              style={{ transform: "translate3d(0, 0, -14px) rotateX(16deg) rotateZ(10deg)" }}
            >
              {/* Silver Base Collar */}
              <div
                className="absolute bottom-0 inset-x-0 h-[10px] rounded-full border border-white/35 bg-gradient-to-r from-[#A1A1AA] via-[#F4F4F5] to-[#71717A]"
                style={{ transform: "translateZ(-2px)" }}
              />
              {/* Knurled Cylindrical Skirt */}
              {[0, 3, 6].map((y) => (
                <div
                  key={`dial-${y}`}
                  className="absolute inset-x-[2px] h-[12px] rounded-full border border-white/25 bg-[repeating-linear-gradient(90deg,#3A3A44_0px,#3A3A44_2px,#16161B_2px,#16161B_4px)]"
                  style={{ top: `${4 - y * 0.5}px`, transform: `translateZ(${y}px)` }}
                />
              ))}
              {/* Top Mode Cap */}
              <div
                className="absolute top-0 inset-x-[3px] h-[11px] rounded-full border border-white/30 bg-[#1A1A20] flex items-center justify-center gap-1"
                style={{ transform: "translateZ(8px)" }}
              >
                <span className="h-1 w-1 rounded-full bg-white/75" />
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span className="h-1 w-1 rounded-full bg-white/75" />
              </div>
            </div>

            {/* ======================================= */}
            {/* 5. SOLID GAP-FREE EF-S ZOOM LENS BARREL */}
            {/* ======================================= */}

            {/* Mount Collar (Z = 3, 6px) */}
            {[3, 6].map((z) => (
              <div
                key={`mnt-${z}`}
                className="pointer-events-none absolute left-[52%] top-[59%] h-[170px] w-[170px] rounded-full border border-white/22 bg-gradient-to-br from-[#34343F] via-[#1B1B22] to-[#0A0A0D]"
                style={{ transform: `translate3d(-50%, -50%, ${z}px)` }}
              />
            ))}

            {/* 3D Extruded AF/MF Switch Block on Right Side of Barrel */}
            <div
              className="pointer-events-none absolute left-[calc(52%+78px)] top-[59%] -translate-y-1/2 w-[14px] h-[38px] [transform-style:preserve-3d]"
              style={{ transform: "translateZ(18px)" }}
            >
              {/* Right Wall */}
              <div
                className="absolute top-0 right-0 w-[12px] h-[38px] border border-white/15 bg-[#121216]"
                style={{ transform: "translate3d(6px, 0, -6px) rotateY(90deg)" }}
              />
              {/* Top & Bottom Walls */}
              <div
                className="absolute top-0 left-0 w-[14px] h-[12px] border border-white/15 bg-[#2A2A34]"
                style={{ transform: "translate3d(0, -6px, -6px) rotateX(90deg)" }}
              />
              <div
                className="absolute bottom-0 left-0 w-[14px] h-[12px] border border-white/10 bg-[#09090C]"
                style={{ transform: "translate3d(0, 6px, -6px) rotateX(-90deg)" }}
              />
              {/* Switch Front Housing + Protruding Toggle */}
              <div className="relative h-full w-full rounded-r border border-white/25 bg-gradient-to-b from-[#2A2A34] to-[#141418] flex flex-col items-center justify-center gap-1.5 shadow-lg">
                <span className="h-2.5 w-2 rounded-[1px] border border-white/30 bg-[#3F3F46]" style={{ transform: "translateZ(3px)" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-gold/90" />
              </div>
            </div>

            {/* Solid Rear Barrel Slices (Z = 10..20px every 2.5px — Zero Gaps) */}
            {REAR_BARREL_Z.map((z) => (
              <div
                key={`rb-${z}`}
                className="pointer-events-none absolute left-[52%] top-[59%] h-[160px] w-[160px] rounded-full border border-white/10 bg-gradient-to-r from-[#2D2D36] via-[#17171D] to-[#08080A]"
                style={{ transform: `translate3d(-50%, -50%, ${z}px)` }}
              />
            ))}

            {/* Solid Ribbed Zoom Grip Barrel Slices (Z = 23..40.5px every 2.5px) */}
            {ZOOM_BARREL_Z.map((z) => (
              <div
                key={`zb-${z}`}
                className="pointer-events-none absolute left-[52%] top-[59%] h-[156px] w-[156px] rounded-full border-[3px] border-dashed border-[#2B2B34] bg-gradient-to-r from-[#23232B] via-[#131317] to-[#070709]"
                style={{ transform: `translate3d(-50%, -50%, ${z}px)` }}
              />
            ))}

            {/* Rotating Outer Zoom Grip Collar (Z = 41px) */}
            <div
              ref={zoomRingRef}
              className="absolute left-[52%] top-[59%] h-[156px] w-[156px] rounded-full border-[7px] border-dashed border-[#3B3B46] bg-gradient-to-r from-[#282831] via-[#15151A] to-[#09090B] shadow-[0_14px_26px_rgba(0,0,0,0.9),inset_0_0_14px_rgba(0,0,0,0.95)]"
              style={{ transform: "translate3d(-50%, -50%, 41px)" }}
            >
              <div className="absolute inset-1 rounded-full border border-white/12" />
            </div>

            {/* Solid Front Tapered Barrel Slices (Z = 44..59px every 3px) */}
            {FRONT_BARREL_Z.map((z, idx) => {
              const size = 148 - idx * 1.5;
              return (
                <div
                  key={`fb-${z}`}
                  className="pointer-events-none absolute left-[52%] top-[59%] rounded-full border border-white/14 bg-gradient-to-r from-[#2E2E38] via-[#16161C] to-[#09090B]"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    transform: `translate3d(-50%, -50%, ${z}px)`,
                  }}
                />
              );
            })}

            {/* Front Engraved Spec & Filter Ring (Z = 63px, counter-rotates on scroll) */}
            <div
              ref={frontSpecRingRef}
              className="absolute left-[52%] top-[59%] h-[138px] w-[138px] rounded-full border border-white/25 bg-[#121216] shadow-[0_16px_30px_rgba(0,0,0,0.92),inset_0_2px_10px_rgba(0,0,0,0.95)]"
              style={{ transform: "translate3d(-50%, -50%, 63px)" }}
            >
              <svg viewBox="0 0 120 120" className="h-full w-full">
                <defs>
                  <path id="dslrTopArc" d="M 16 60 A 44 44 0 1 1 104 60" />
                  <path id="dslrBottomArc" d="M 12 64 A 48 48 0 0 0 108 64" />
                </defs>
                <text
                  fill="#E4E4E7"
                  fontSize="5.4"
                  fontWeight="600"
                  letterSpacing="0.85"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  <textPath href="#dslrTopArc" startOffset="50%" textAnchor="middle">
                    BALKES ZOOM LENS 18-55mm 1:3.5-5.6 II
                  </textPath>
                </text>
                <text
                  fill="#A1A1AA"
                  fontSize="5.3"
                  fontWeight="500"
                  letterSpacing="0.9"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  <textPath href="#dslrBottomArc" startOffset="50%" textAnchor="middle">
                    Φ58mm • BALKES OPTICS
                  </textPath>
                </text>
              </svg>
            </div>

            {/* Deep Stepped Inner Optical Baffle Tunnel (Z = 64, 58, 52px) */}
            <div
              className="pointer-events-none absolute left-[52%] top-[59%] h-[100px] w-[100px] rounded-full border border-white/15 bg-transparent shadow-[inset_0_0_16px_rgba(0,0,0,1)]"
              style={{ transform: "translate3d(-50%, -50%, 64px)" }}
            />
            <div
              className="pointer-events-none absolute left-[52%] top-[59%] h-[94px] w-[94px] rounded-full border border-white/10 bg-transparent shadow-[inset_0_0_18px_rgba(0,0,0,1)]"
              style={{ transform: "translate3d(-50%, -50%, 58px)" }}
            />
            <div
              className="pointer-events-none absolute left-[52%] top-[59%] h-[88px] w-[88px] rounded-full border border-white/10 bg-[#050507] shadow-[inset_0_0_20px_rgba(0,0,0,1)]"
              style={{ transform: "translate3d(-50%, -50%, 52px)" }}
            />

            {/* Mechanical 8-Blade Aperture Iris Recessed Inside Optical Tunnel (Z = 48px) */}
            <div
              className="absolute left-[52%] top-[59%] h-[84px] w-[84px] rounded-full overflow-hidden bg-[#040406] shadow-[inset_0_0_22px_rgba(0,0,0,1)]"
              style={{ transform: "translate3d(-50%, -50%, 48px)" }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(56,189,248,0.24),rgba(16,185,129,0.14)_38%,rgba(234,179,8,0.16)_64%,#030305_88%)]" />

              <svg viewBox="0 0 200 200" className="relative z-10 h-full w-full">
                <defs>
                  <clipPath id="dslrDeepLensClip">
                    <circle cx="100" cy="100" r="96" />
                  </clipPath>
                  <radialGradient id="dslrDeepCoreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#EAB308" stopOpacity="0.38" />
                    <stop offset="55%" stopColor="#0EA5E9" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#030305" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="100" cy="100" r="68" fill="url(#dslrDeepCoreGlow)" />

                <g clipPath="url(#dslrDeepLensClip)">
                  {Array.from({ length: BLADE_COUNT }).map((_, i) => (
                    <g
                      key={i}
                      style={{
                        transformOrigin: "100px 100px",
                        transform: `rotate(${i * (360 / BLADE_COUNT)}deg)`,
                      }}
                    >
                      <g
                        ref={(el) => {
                          bladeRefs.current[i] = el;
                        }}
                        style={{ transformOrigin: "100px 12px" }}
                      >
                        <path
                          d="M 90 14 L 128 -60 L 235 -10 L 192 68 L 138 28 Z"
                          fill="#111115"
                          stroke="#2B2B35"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M 138 28 L 192 68"
                          stroke="#EAB308"
                          strokeOpacity="0.4"
                          strokeWidth="1"
                        />
                      </g>
                    </g>
                  ))}
                </g>
              </svg>
            </div>

            {/* ======================================================= */}
            {/* 6. FRONT GLASS DOME + CURSOR-FOLLOWING OPTICAL LIGHT    */}
            {/* ======================================================= */}
            <div
              ref={lensGlassRef}
              className="pointer-events-none absolute left-[52%] top-[59%] h-[88px] w-[88px] rounded-full overflow-hidden border border-white/22 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_48%)] shadow-[inset_0_-10px_18px_rgba(0,0,0,0.82)]"
              style={{ transform: "translate3d(-50%, -50%, 66px)" }}
            >
              {/* Counter-Drifting Internal Chromatic Bokeh / Caustic */}
              <div
                ref={causticRef}
                className="absolute inset-0 flex items-center justify-center"
                style={{ opacity: 0.35 }}
              >
                <div className="h-5 w-5 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.55),rgba(56,189,248,0.22)_55%,transparent_75%)] blur-[2px]" />
              </div>

              {/* Small Crisp Optical Light Following Cursor */}
              <div
                ref={cursorLightRef}
                className="absolute inset-0 flex items-center justify-center"
                style={{ opacity: 0 }}
              >
                <div className="relative flex items-center justify-center h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.78)_0%,rgba(250,204,21,0.45)_30%,rgba(56,189,248,0.18)_58%,transparent_75%)]">
                  <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_#FFFFFF]" />
                </div>
              </div>
            </div>

            {/* Floating Gold Auto-Focus Reticle Brackets (Z = 76px) */}
            <div
              ref={reticleRef}
              className="pointer-events-none absolute left-[52%] top-[59%] h-[60px] w-[60px] transition-opacity duration-200"
              style={{ transform: "translate3d(-50%, -50%, 76px)" }}
            >
              <span className="absolute top-0 left-0 h-3 w-3 border-t-[1.5px] border-l-[1.5px] border-gold" />
              <span className="absolute top-0 right-0 h-3 w-3 border-t-[1.5px] border-r-[1.5px] border-gold" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b-[1.5px] border-l-[1.5px] border-gold" />
              <span className="absolute bottom-0 right-0 h-3 w-3 border-b-[1.5px] border-r-[1.5px] border-gold" />
            </div>
          </div>
        </div>
      </div>

      {/* Live Aperture / Focus Readout Strip */}
      <div className="relative z-10 mt-2 flex items-center justify-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-surface px-4 py-1.5 text-[11px] font-mono tracking-wider text-ink-secondary">
          <span className="inline-flex items-center gap-1.5 text-gold font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span ref={fStopRef}>f/3.5</span>
          </span>
          <span className="text-white/20">|</span>
          <span>18-55mm DSLR</span>
          <span className="text-white/20">|</span>
          <span className="text-ink-muted">SCROLL FOCUS</span>
        </div>
      </div>
    </div>
  );
}
