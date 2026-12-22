"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Layers } from "lucide-react";

interface ProjectItem {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  rotate: number;
  liveUrl?: string;
  liveUrl2?: string;
  liveUrlWorker?: string;
  playStoreUrl?: string;
  playStoreUrl2?: string;
  appStoreUrl?: string;
  status?: string;
}

const projects: ProjectItem[] = [
  {
    id: "growati",
    name: "Growati",
    desc: "AI tool for YouTube post-production that generates thumbnails, titles, descriptions and chapters. Queue-based workers, credit billing, affiliate program and a CI/CD pipeline with one-click rollback.",
    tags: ["Next.js", "Bun", "ElysiaJS", "PostgreSQL", "Redis", "AWS ECS", "GitHub Actions"],
    rotate: -4,
    status: "Production on AWS ECS"
  },
  {
    id: "waeerp",
    name: "WAE ERP & LMS",
    desc: "ERP and LMS for the academy with an Admin, Master and Unit franchise hierarchy, certificate generator, Zoho Books invoicing and live classes.",
    tags: ["Next.js", "Express.js", "Supabase", "Docker", "AWS App Runner"],
    rotate: 5,
    liveUrl: "https://resources.weareengineer.com"
  },
  {
    id: "waesocial",
    name: "WAE Social",
    desc: "Student community app with feed, chat, clubs, jobs and a coin wallet. Cut Supabase realtime load by removing 40 of 41 subscriptions.",
    tags: ["React Native", "Expo", "Supabase Realtime", "Firebase Auth", "Razorpay"],
    rotate: -6,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.waeapps.social"
  },
  {
    id: "migration",
    name: "Supabase to AWS Migration",
    desc: "Repeatable kit that moved two Supabase projects (74 tables, 76 users, 143 files) to self-hosted Supabase on EC2, verified by row counts and content hashes, with daily encrypted S3 backups.",
    tags: ["AWS EC2", "Docker", "S3", "IAM", "PostgreSQL", "Bash"],
    rotate: 3,
    status: "Infrastructure project"
  },
  {
    id: "bizbill",
    name: "BizBill POS",
    desc: "Billing and inventory system for wholesale and restaurant stores with PDF invoices, WhatsApp delivery, Razorpay payments and five user roles.",
    tags: ["React", "Express.js", "MongoDB", "Razorpay", "WhatsApp API"],
    rotate: -5,
    liveUrl: "https://billing.magicaltreat.com"
  },
  {
    id: "festbuzz",
    name: "FestBuzz",
    desc: "College fest platform: events, ticket sales, solo and team registration, QR check-in, seven user roles, multi-round judging and PDF certificates.",
    tags: ["Next.js", "Node.js", "MongoDB", "AWS S3", "Easebuzz"],
    rotate: 6,
    liveUrl: "https://www.festbuzz.in"
  },
  {
    id: "shareitclub",
    name: "ShareItClub",
    desc: "Book exchange app for iOS and Android with distance search, real-time chat, a points system and an admin dashboard, tuned for 2000-3000 concurrent users.",
    tags: ["React Native", "Expo", "Express.js", "MongoDB", "Socket.io", "AWS S3"],
    rotate: -3,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.shareitclubs",
    appStoreUrl: "https://apps.apple.com/in/app/shareit-club-book-sharing/id6761313329"
  },
  {
    id: "texttiletrade",
    name: "TextTileTrade",
    desc: "B2B app for textile manufacturers, traders and wholesalers with OTP login, chat with media, group chats, broadcast lists and business profiles.",
    tags: ["React Native", "Expo", "TypeScript", "Express.js", "Supabase"],
    rotate: 7,
    liveUrl: "https://textiletrade.in",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.textiletrade.in",
    appStoreUrl: "https://apps.apple.com/in/app/textile-trade/id6764899520"
  },
  {
    id: "hyrup",
    name: "HyrUp",
    desc: "Home services marketplace with customer and worker apps, live booking requests and location, Cashfree payments, wallet and an AI chatbot.",
    tags: ["Next.js", "Express.js", "Socket.io", "Supabase", "Capacitor", "Cashfree"],
    rotate: -5,
    liveUrl: "https://www.hyrup.co.in",
    liveUrlWorker: "https://hyrup-worker-app.vercel.app/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.hyrup.worker&pli=1"
  },
  {
    id: "wae",
    name: "WAE Academy",
    desc: "Academy website with admin dashboard, PDF-to-course tool, lead forms with email, and a Firebase to Supabase move done through a compatibility layer.",
    tags: ["Next.js", "Supabase", "Brevo", "GSAP"],
    rotate: 4,
    liveUrl: "https://weareengineer.com",
    liveUrl2: "https://colleges.weareengineer.com"
  },
  {
    id: "dlabs",
    name: "Dlabs",
    desc: "Lab test booking platform with a web app, a mobile app and a rider app for sample collection, slot locking, Razorpay payments and nearby labs on Google Maps.",
    tags: ["React", "React Native", "Expo", "Express.js", "MongoDB", "Razorpay"],
    rotate: -3,
    liveUrl: "https://www.dilatelabs.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.lokesh_kabra.dlabs_app",
    playStoreUrl2: "https://play.google.com/store/apps/details?id=com.lokesh_kabra.dlabs_rider"
  },
  {
    id: "magicaltreat",
    name: "Magical Treat",
    desc: "Meal plans and dine-in ordering through table QR codes, with Razorpay and PhonePe payments, wallet, coupons and a loyalty stamp card.",
    tags: ["React Native", "Expo", "Node.js", "Supabase", "Razorpay", "PhonePe"],
    rotate: 5,
    liveUrl: "https://www.magicaltreat.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.magicaltreat.app"
  },
];

const CARD_WIDTH = 380;
const CARD_GAP = 80;
const CARD_PADDING = 60;

export default function FeaturedProjects() {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const pinEl = pinRef.current;
    const containerEl = containerRef.current;
    const titleEl = titleRef.current;

    if (!pinEl || !containerEl || !titleEl) return;

    const mm = gsap.matchMedia();

    // Responsive ScrollTrigger logic using gsap.matchMedia
    mm.add("(min-width: 768px) and (min-height: 600px)", () => {
      const vw = pinEl.clientWidth;
      const cardWidth = 380;
      const cardGap = 80;
      const cardPadding = 60;
      const cardHeight = 460;

      // Set CSS variables for desktop horizontal scroll layout
      pinEl.style.setProperty("--card-width", `${cardWidth}px`);
      pinEl.style.setProperty("--card-gap", `${cardGap}px`);
      pinEl.style.setProperty("--card-padding", `${cardPadding}px`);
      pinEl.style.setProperty("--card-height", `${cardHeight}px`);
      pinEl.style.setProperty("--container-left", "0px");

      // Apply base rotations to card wrappers on desktop
      const cardWrappers = containerEl.querySelectorAll(".project-card-tilt-wrapper");
      cardWrappers.forEach((el, idx) => {
        const rotate = projects[idx].rotate;
        (el as HTMLElement).style.setProperty("--rotate-angle", `${rotate}deg`);
      });

      // Immediately push container fully off-screen right
      gsap.set(containerEl, { x: vw + 50, opacity: 1 });

      const totalRowWidth =
        projects.length * (cardWidth + cardGap) - cardGap + cardPadding * 2;
      const endX = -(totalRowWidth - vw + 80);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: "+=10000px",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Phase 1: title shrinks and glides to top-left
      tl.to(
        titleEl,
        {
          top: "64px",
          left: "48px",
          scale: 0.5,
          transformOrigin: "top left",
          duration: 1.5,
          ease: "power2.out",
        },
        0
      );

      // Dynamic rotation tilt tweens (staggered wave)
      if (cardWrappers.length > 0) {
        tl.to(
          cardWrappers,
          {
            rotation: (idx) => projects[idx].rotate - 12,
            duration: 0.6,
            stagger: 0.08,
            ease: "sine.inOut",
          },
          0.2
        );

        tl.to(
          cardWrappers,
          {
            rotation: (idx) => projects[idx].rotate + 12,
            duration: 0.6,
            stagger: 0.08,
            ease: "sine.inOut",
          },
          0.8
        );

        tl.to(
          cardWrappers,
          {
            rotation: (idx) => projects[idx].rotate - 12,
            duration: 0.6,
            stagger: 0.08,
            ease: "sine.inOut",
          },
          1.4
        );

        tl.to(
          cardWrappers,
          {
            rotation: (idx) => projects[idx].rotate + 12,
            duration: 0.6,
            stagger: 0.08,
            ease: "sine.inOut",
          },
          2.0
        );

        tl.to(
          cardWrappers,
          {
            rotation: (idx) => projects[idx].rotate,
            duration: 0.4,
            stagger: 0.08,
            ease: "sine.inOut",
          },
          2.6
        );
      }

      // Phase 2: cards row slides right→left at a constant speed for the whole scroll.
      // Added last so its duration can match the end of the tilt tweens.
      tl.fromTo(
        containerEl,
        { x: vw + 50 },
        { x: endX, duration: tl.duration() - 0.2, ease: "none" },
        0.2
      );

      // Restore the stacked/phone layout values when the viewport stops matching (e.g. rotating a tablet)
      return () => {
        pinEl.style.setProperty("--card-width", "100%");
        pinEl.style.setProperty("--card-height", "auto");
        pinEl.style.setProperty("--card-gap", "24px");
        pinEl.style.setProperty("--card-padding", "16px");
        pinEl.style.setProperty("--container-left", "auto");
        containerEl.querySelectorAll<HTMLElement>(".project-card-tilt-wrapper").forEach((el) => {
          el.style.removeProperty("--rotate-angle");
        });
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      id="projects"
      ref={pinRef}
      className="relative w-full h-auto tall:h-svh bg-[#050816] overflow-visible tall:overflow-hidden border-b border-line py-16 tall:py-0"
      style={{
        ["--card-width" as any]: "100%",
        ["--card-height" as any]: "auto",
        ["--card-gap" as any]: "24px",
        ["--card-padding" as any]: "16px",
        ["--rotate-angle" as any]: "0deg",
        ["--container-left" as any]: "auto",
      }}
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Title */}
      <div
        ref={titleRef}
        className="relative tall:absolute z-20 pointer-events-none flex flex-col items-center gap-2 mb-12 tall:mb-0 tall:top-1/2 tall:left-1/2 tall:-translate-x-1/2 tall:-translate-y-1/2"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
          Selected works
        </span>
        <h2 className="font-display text-3xl sm:text-5xl tall:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase text-center sm:whitespace-nowrap">
          Featured Projects
        </h2>
        <span className="font-mono text-[11px] text-secondary tracking-widest uppercase mt-2 animate-pulse tall:block hidden">
          Scroll down to stack cards
        </span>
      </div>

      {/* Cards row */}
      <div
        ref={containerRef}
        className="relative tall:absolute top-auto tall:top-1/2 tall:-translate-y-1/2 flex flex-row items-center pointer-events-auto tall:pointer-events-none w-full tall:w-auto overflow-x-auto tall:overflow-visible scrollbar-none snap-x snap-mandatory py-4"
        style={{
          left: "var(--container-left, auto)",
          gap: "var(--card-gap, 20px)",
          paddingLeft: "var(--card-padding, 20px)",
          paddingRight: "var(--card-padding, 20px)",
        }}
      >
        {projects.map((proj, idx) => {
          const duration = 5.5 + idx * 0.5;
          const delay = idx * 0.2;

          return (
            <div
              key={proj.id}
              className="project-card-tilt-wrapper flex-shrink-0 pointer-events-auto w-[290px] tall:w-[var(--card-width,380px)] snap-center"
              style={{
                width: "var(--card-width, 290px)",
                height: "var(--card-height, 420px)",
                transform: "rotate(var(--rotate-angle, 0deg))",
                transformOrigin: "center center",
              }}
            >
              <div
                className="wiggle-card w-full h-full bg-[#0F172A] border border-line rounded-2xl p-6 flex flex-col justify-between"
                style={{
                  boxShadow: "none",
                  zIndex: idx + 1,
                  "--base-rotate": "0deg",
                  animationDuration: duration + "s",
                  animationDelay: delay + "s",
                } as React.CSSProperties}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[11px] text-accent tracking-wider font-semibold uppercase">
                      Case Study
                    </span>
                    <div className="flex gap-2 text-secondary">
                      <Layers size={14} />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">
                    {proj.name}
                  </h3>

                  <p className="text-secondary text-xs sm:text-sm leading-relaxed font-sans">
                    {proj.desc}
                  </p>
                </div>

                <div className="flex flex-col gap-4 mt-6">
                  <div className="flex flex-wrap gap-1.5 border-t border-line/40 pt-4">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-secondary/90 bg-background/50 px-2 py-0.5 border border-line rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-2 items-center mt-2">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase text-white hover:text-accent tracking-wider flex items-center gap-1 transition-colors duration-200"
                      >
                        <span>Website</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {proj.liveUrl2 && (
                      <a
                        href={proj.liveUrl2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase text-white hover:text-accent tracking-wider flex items-center gap-1 transition-colors duration-200"
                      >
                        <span>Colleges</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {proj.liveUrlWorker && (
                      <a
                        href={proj.liveUrlWorker}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase text-white hover:text-accent tracking-wider flex items-center gap-1 transition-colors duration-200"
                      >
                        <span>Worker App</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {proj.playStoreUrl && (
                      <a
                        href={proj.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase text-[#10B981] hover:text-accent tracking-wider flex items-center gap-1 transition-colors duration-200"
                      >
                        <span>Android</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {proj.playStoreUrl2 && (
                      <a
                        href={proj.playStoreUrl2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase text-[#10B981] hover:text-accent tracking-wider flex items-center gap-1 transition-colors duration-200"
                      >
                        <span>Rider App</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {proj.appStoreUrl && (
                      <a
                        href={proj.appStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase text-[#38BDF8] hover:text-accent tracking-wider flex items-center gap-1 transition-colors duration-200"
                      >
                        <span>iOS App</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {!proj.liveUrl && !proj.liveUrl2 && !proj.liveUrlWorker && !proj.playStoreUrl && !proj.playStoreUrl2 && !proj.appStoreUrl && (
                      <span className="font-mono text-[11px] uppercase text-secondary/50 tracking-wider">
                        {proj.status ?? "Internal System"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
