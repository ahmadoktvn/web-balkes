"use client";

import { NextStudio } from "next-sanity/studio";
import Link from "next/link";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="min-h-screen bg-canvas text-ink flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full rounded-2xl border border-white/10 bg-surface p-8 space-y-5">
          <span className="inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-medium uppercase tracking-wider text-gold">
            Sanity Studio Setup
          </span>
          <h1 className="font-display text-3xl font-bold">
            Sanity CMS Belum Dihubungkan
          </h1>
          <p className="text-sm leading-relaxed text-ink-secondary">
            Untuk mengaktifkan dashboard CMS di rute <code className="text-gold">/studio</code>, buat project gratis di{" "}
            <a
              href="https://www.sanity.io/manage"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              sanity.io/manage
            </a>{" "}
            lalu isi <code className="text-ink">NEXT_PUBLIC_SANITY_PROJECT_ID</code> di file{" "}
            <code className="text-ink">.env.local</code>.
          </p>
          <div className="rounded-xl bg-canvas border border-white/10 p-4 text-xs font-mono text-ink-secondary space-y-1">
            <p>NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id</p>
            <p>NEXT_PUBLIC_SANITY_DATASET=production</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-canvas hover:bg-gold-hover transition"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
