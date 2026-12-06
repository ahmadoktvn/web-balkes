"use client";

import { useState } from "react";
import { Check, ClipboardList } from "lucide-react";
import { PRODUCTION_ROADMAP } from "@/lib/yearbook-data";

export function ProductionRoadmap() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PRODUCTION_ROADMAP[activeStep];

  return (
    <div className="space-y-8">
      {/* Step Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PRODUCTION_ROADMAP.map((phase, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={phase.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`rounded-2xl border p-5 text-left transition-all ${
                isActive
                  ? "border-gold bg-gold/10 shadow-lg shadow-black/30"
                  : "border-white/10 bg-surface hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-display text-2xl font-bold text-gold">
                  {phase.step}
                </span>
                <span className="rounded-full border border-white/10 bg-canvas px-2.5 py-0.5 text-[11px] text-ink-secondary">
                  {phase.duration}
                </span>
              </div>
              <h3 className="text-base font-semibold text-ink">{phase.title}</h3>
            </button>
          );
        })}
      </div>

      {/* Phase Detail Panel */}
      <div className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 space-y-6">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Fase {current.step} &bull; {current.duration}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {current.title}
          </h3>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {current.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="rounded-2xl border border-gold/25 bg-canvas p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              Dikerjakan Tim Balkes Visual
            </p>
            <ul className="space-y-2.5">
              {current.balkesHandles.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-gold mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-canvas p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink">
              Yang Disiapkan Panitia Sekolah
            </p>
            <ul className="space-y-2.5">
              {current.committeePrepares.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <ClipboardList
                    className="h-4 w-4 shrink-0 text-ink-muted mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
