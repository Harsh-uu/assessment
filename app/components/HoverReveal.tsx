"use client";

import { useState } from "react";
import Image from "next/image";

const description =
  "Works with the tools your team already uses—so you can automate without changing your stack.Works with the tools your team already uses—so you can automate without changing your stack.Works with the tools your team already uses—so you can automate without changing your stack.Works with the tools your team already uses—so you can automate without changing your stack.Works with the tools your team already uses—so you can automate without";

const brands = [
  { id: "shopify", name: "Ramp", logo: "/ramp.png" },
  { id: "cursor", name: "Cursor", logo: "/cursor.png" },
  { id: "businesswire", name: "Shopify", logo: "/SVG.png" },
  { id: "ramp", name: "Ramp", logo: "/ramp.png" },
];

export default function HoverReveal() {
  const [active, setActive] = useState(0);

  return (
    <section className="flex h-[90%] my-auto w-full border-y border-white/10 bg-[#101015] font-sans text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center border-x border-white/10 px-6 md:px-10 py-14">
      <div className="mb-10">
        <h2
          className="text-3xl font-medium"
          style={{ fontFamily: "var(--font-archivo-src), system-ui, sans-serif" }}
        >
          Build Faster. <br className="md:hidden" />Automate Smarter.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed tracking-tight text-white/60">
          Works with the tools your team already uses—so you can automate
          without changing your stack.
        </p>
        <div className="mt-6 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-5">
          <button
            className="group inline-flex cursor-pointer items-center gap-3 rounded-xs bg-white py-0.5 pl-2.5 pr-0.5 text-sm font-semibold text-black transition-colors hover:bg-white/80"
            style={{ fontFamily: "var(--font-mono-src), ui-monospace, monospace" }}
          >
            Get Started
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xs bg-black text-white transition-transform hover:cursor-pointer">
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <button
            className="cursor-pointer text-sm text-white/80 transition-colors hover:text-white"
            style={{ fontFamily: "var(--font-mono-src), ui-monospace, monospace" }}
          >
            Request a Trial
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-8 md:h-85 md:flex-row md:gap-0 md:overflow-hidden md:border md:border-white/10">
        {brands.map((b, i) => {
          const isActive = active === i;
          const hideOnMobile = i >= 2;
          return (
            <div
              key={b.id}
              onMouseEnter={() => setActive(i)}
              className={[
                "group relative flex flex-col overflow-hidden border border-white/10 md:cursor-pointer md:border-0 md:border-r md:transition-all md:duration-700 md:ease-out md:last:border-r-0",
                isActive ? "md:flex-[3.5]" : "md:flex-1",
                hideOnMobile ? "hidden md:flex" : "flex",
              ].join(" ")}
            >
              <div
                className={[
                  "flex h-14 shrink-0 items-center border-b border-white/10 px-4",
                  "justify-start",
                  isActive ? "md:justify-start" : "md:justify-center",
                ].join(" ")}
              >
                <Image
                  src={b.logo}
                  alt={b.name}
                  width={120}
                  height={24}
                  className="h-6 w-auto object-contain"
                />
              </div>

              <div className="relative flex flex-1 flex-col px-4 py-4">
                <div
                  className={[
                    "overflow-hidden transition-[clip-path] duration-200",
                    isActive
                      ? "[clip-path:inset(0_0_0_0)] md:delay-700"
                      : "[clip-path:inset(0_0_0_0)] md:[clip-path:inset(0_0_100%_0)] md:delay-0",
                  ].join(" ")}
                >
                  <p className="text-md leading-relaxed text-white/50">
                    {description}
                  </p>
                </div>

                <div className="mt-auto flex items-end justify-between pt-10 md:pt-4">
                  <span className="text-xl font-semibold text-[#87878a]">
                    {b.name}
                  </span>
                  <div
                    className={[
                      "text-right transition-opacity duration-300",
                      isActive
                        ? "opacity-100 md:delay-700"
                        : "opacity-100 md:opacity-0 md:delay-0",
                    ].join(" ")}
                  >
                    <div className="text-xs text-white">John</div>
                    <div className="text-[10px] text-white/60">
                      Director Head
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        className="mt-[2rem] cursor-pointer self-center rounded-xs bg-white px-3 py-1.5 text-base font-bold uppercase tracking-widest text-black tracking-tighter transition-colors hover:bg-white/90 md:hidden"
        style={{ fontFamily: "var(--font-mono-src), ui-monospace, monospace" }}
      >
        Read More
      </button>

      </div>
    </section>
  );
}
