"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import items from "@/app/data/process.json";

type Item = {
  title: string;
  description: string;
  img: string;
  logo: string;
};

const data = items as Item[];

export default function StickyScroll() {
  const [active, setActive] = useState(0);
  const [entering, setEntering] = useState(false);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pendingRef = useRef<number | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = parseInt(
              (e.target as HTMLElement).dataset.idx as string,
              10,
            );
            if (idx === pendingRef.current) return;
            pendingRef.current = idx;
            setEntering(true);
            window.setTimeout(() => {
              setActive(idx);
              setEntering(false);
            }, 150);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    sentinelRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const item = data[active];

  return (
    <section className="relative mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
      <div className="flex flex-col gap-10 py-12 md:hidden">
        <div className="mb-2">
          <span className="inline-flex w-fit items-center rounded-full border border-[#0F8035] bg-emerald-50 px-4 py-1.5 text-sm font-medium text-[#0F8035]">
            Process
          </span>
          <h2 className="mt-6 font-display text-4xl leading-[1.1] tracking-tighter text-gray-900">
            Built for modern enterprise workflows
          </h2>
        </div>
        {data.map((it, i) => (
          <div key={it.title} className="flex flex-col gap-4">
            <div className="flex w-fit items-center gap-2.5 rounded-xl border border-[#E3E3E3] bg-[#fafafa] px-4 py-2.5 font-display">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center"
                aria-hidden
              >
                <Image
                  src={`/${it.logo}`}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="text-xl tracking-tight text-gray-900">
                {it.title}
              </span>
            </div>
            <p className="max-w-md text-base leading-relaxed tracking-tight text-[#495A4F]">
              {it.description}
            </p>
            <div className="relative mx-auto aspect-square w-full max-w-90">
              <Image
                src={`/${it.img}`}
                alt={it.title}
                fill
                sizes="80vw"
                className="object-contain"
              />
            </div>
            {i < data.length - 1 && (
              <hr className="mt-4 border-t border-[#E3E3E3]" />
            )}
          </div>
        ))}
      </div>

      <div className="relative hidden h-[600vh] w-full md:block">
      <div className="sticky top-0 flex h-screen w-full flex-col">
        <div className="grid w-full flex-1 grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:gap-16">
          <div className="flex h-full flex-col justify-center">
            <span className="mb-4 inline-flex w-fit items-center rounded-full border border-[#0F8035] bg-emerald-50 px-4 py-1.5 text-sm font-medium text-[#0F8035]">
              Process
            </span>
            <h2 className="mb-10 font-display text-4xl leading-[1.1] tracking-tight text-gray-900 lg:text-5xl">
              Built for modern <br className="hidden md:block" />
              enterprise workflows
            </h2>

            <ul className="flex flex-col gap-2">
              {data.map((it, i) => {
                const isActive = i === active;
                return (
                  <li key={it.title}>
                    <button
                      type="button"
                      onClick={() =>
                        sentinelRefs.current[i]?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        })
                      }
                      className={[
                        "flex w-fit font-display items-center gap-2.5 rounded-xl text-left transition-all duration-300",
                        isActive
                          ? "border border-[#E3E3E3] bg-[#fafafa] px-4 py-2.5 text-gray-900"
                          : "border border-transparent px-0 py-1 text-[#C7D1CB] hover:text-gray-500",
                      ].join(" ")}
                    >
                      {isActive && (
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center"
                          aria-hidden
                        >
                          <Image
                            src={`/${it.logo}`}
                            alt=""
                            width={24}
                            height={24}
                            className="h-6 w-6 object-contain"
                          />
                        </span>
                      )}
                      <span
                        className={[
                          "tracking-tight transition-all duration-300",
                          isActive
                            ? "text-xl md:text-2xl"
                            : "text-xl pl-4 md:text-2xl",
                        ].join(" ")}
                      >
                        {it.title}
                      </span>
                    </button>

                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{
                        gridTemplateRows: isActive ? "1fr" : "0fr",
                        opacity: isActive && !entering ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="max-w-md pb-2 pt-3 text-base leading-relaxed tracking-tight text-[#495A4F] transition-all duration-300"
                          style={{
                            transform:
                              isActive && !entering
                                ? "translateY(0)"
                                : "translateY(8px)",
                          }}
                        >
                          {it.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex h-full items-center justify-center">
            <div
              className="relative aspect-square w-full max-w-[420px] transition-all duration-300"
              style={{
                opacity: entering ? 0 : 1,
                transform: entering ? "translateY(12px)" : "translateY(0)",
                transitionProperty: "opacity, transform",
              }}
            >
              <Image
                key={item.img}
                src={`/${item.img}`}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 40vw, 80vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className="relative left-1/2 hidden w-screen -translate-x-1/2 border-t border-[#E3E3E3] bg-linear-to-r from-[#fafafa] via-emerald-50/40 to-[#fafafa] lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-10 py-5 lg:px-16">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0F8035]" />
              </span>
              <span className="font-display text-sm tracking-tight text-gray-900">
                Trusted by 10,000+ teams shipping faster every day
              </span>
            </div>
            <div className="flex items-center gap-8 font-display text-sm tracking-tight text-[#495A4F]">
              <div>
                <span className="font-semibold text-gray-900">50M+</span>{" "}
                workflows / day
              </div>
              <div className="h-4 w-px bg-[#E3E3E3]" />
              <div>
                <span className="font-semibold text-gray-900">99.9%</span>{" "}
                uptime SLA
              </div>
              <div className="h-4 w-px bg-[#E3E3E3]" />
              <div>
                <span className="font-semibold text-gray-900">4.9</span>
                <span className="ml-0.5 text-[#0F8035]">★</span> rating
              </div>
            </div>
          </div>
        </div>
      </div>

        {data.map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              sentinelRefs.current[i] = el;
            }}
            data-idx={i}
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 h-screen snap-center"
            style={{ top: `${i * 150}vh` }}
          />
        ))}
      </div>
    </section>
  );
}
