"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Command,
  Mail,
  MapPin,
  Menu,
  MonitorCog,
  Network,
  RadioTower,
  Wrench,
  X,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";

const experience = [
  {
    company: "PsychPlus",
    role: "IT Product Support Specialist",
    period: "Dec 2026 — Present",
    location: "Karachi, Pakistan",
    logo: "/psychplus_logo.jpg",
    kind: "current",
    description:
      "Product support focused on helping teams keep their technology and day-to-day operations running smoothly.",
    tags: ["Product support", "Issue resolution", "IT operations"],
  },
  {
    company: "Wavetec",
    role: "Team Lead Support Engineer",
    period: "Jan 2024 — Dec 2026",
    location: "Pakistan · On-site",
    logo: "/assets/logo.png",
    kind: "previous",
    description:
      "Technical support and support engineering leadership across enterprise technology environments.",
    tags: ["Technical support", "Team coordination", "Enterprise systems"],
  },
  {
    company: "Wavetec",
    role: "Field Operations Engineer",
    period: "Jun 2022 — Jan 2024",
    location: "Karachi, Pakistan · On-site",
    logo: "/assets/logo.png",
    kind: "previous",
    description:
      "Field operations and on-site technical support for deployed technology and customer environments.",
    tags: ["Field operations", "Hardware support", "Troubleshooting"],
  },
  {
    company: "Razi Sons Pvt Ltd",
    role: "IT Assistant",
    period: "May 2021 — May 2022",
    location: "Karachi, Pakistan · On-site",
    logo: "/assets/image.png",
    kind: "previous",
    description: "IT support responsibilities across everyday business technology needs.",
    tags: ["IT support", "Systems", "User assistance"],
  },
];

const skillGroups = [
  {
    title: "Product & technical support",
    intro: "Keeping business-critical technology reliable and usable.",
    icon: MonitorCog,
    skills: [
      "Enterprise IT Support",
      "Product Support",
      "Troubleshooting",
      "System Configuration",
      "Cash Deposit Machines",
      "SNBC Devices",
      "QA & Testing",
      "Enterprise Solutions",
    ],
  },
  {
    title: "Infrastructure & field operations",
    intro: "Hands-on support across devices, networks and infrastructure.",
    icon: Network,
    skills: [
      "LAN Networking",
      "CCTV Installation",
      "Hardware Diagnostics",
      "Software Installation",
      "Preventive Maintenance",
      "System Administration",
    ],
  },
  {
    title: "Creative & communication",
    intro: "Turning information into clear, useful communication.",
    icon: RadioTower,
    skills: [
      "Graphic Design",
      "Video Editing",
      "Documentary Production",
      "Voiceover Recording",
      "Content Writing",
      "Presentation Design",
    ],
  },
  {
    title: "Office & productivity",
    intro: "Organising information and supporting everyday workflows.",
    icon: BriefcaseBusiness,
    skills: [
      "MS Word",
      "MS Excel",
      "MS PowerPoint",
      "Data Entry",
      "Data Management",
      "Customer Service",
    ],
  },
];

const socials = [
  {
    label: "LinkedIn",
    detail: "Professional profile",
    href: "https://www.linkedin.com/in/sharjeel-jamal-020a4a221/",
    color: "#0A66C2",
    icon: FaLinkedinIn,
  },
  {
    label: "WhatsApp",
    detail: "Start a conversation",
    href: "https://wa.me/923162415960",
    color: "#25D366",
    icon: FaWhatsapp,
  },
  {
    label: "Instagram",
    detail: "@sharjeel034",
    href: "https://www.instagram.com/sharjeel034",
    color: "#D62976",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    detail: "Sharjeel Shah",
    href: "https://www.facebook.com/sharjeel.shah.174303",
    color: "#0866FF",
    icon: FaFacebookF,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const heroRoles = [
  "IT Product Support Specialist",
  "Customer Support Engineer",
  "Technical Support Engineer",
];


function DigitalGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const count = mobile ? 4300 : 7600;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const points: { x: number; y: number; z: number }[] = [];
    const torus: { x: number; y: number; z: number }[] = [];
    const flow: { x: number; y: number; z: number }[] = [];
    const chip: { x: number; y: number; z: number }[] = [];
    const cube: { x: number; y: number; z: number }[] = [];
    const helix: { x: number; y: number; z: number }[] = [];
    const servers: { x: number; y: number; z: number }[] = [];
    const offsetsX = new Float32Array(count);
    const offsetsY = new Float32Array(count);
    const velocityX = new Float32Array(count);
    const velocityY = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = golden * i;
      points.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });

      const u = (i / count) * Math.PI * 2;
      const v = i * 0.071;
      const major = 0.66;
      const minor = 0.31;
      torus.push({
        x: (major + minor * Math.cos(v)) * Math.cos(u),
        y: minor * Math.sin(v) * 1.12,
        z: (major + minor * Math.cos(v)) * Math.sin(u),
      });

      const lane = (i % 19) / 18 - 0.5;
      const progress = i / count;
      flow.push({
        x: lane * 1.55 + Math.sin(progress * Math.PI * 12) * 0.12,
        y: Math.sin(progress * Math.PI * 8 + lane * 2) * 0.38,
        z: (progress - 0.5) * 1.5,
      });

      // Microchip: central silicon die surrounded by four pin banks and traces.
      const chipStep = Math.floor(i / 4) % 19;
      const chipT = (chipStep / 18) * 2 - 1;
      const chipSide = Math.floor(i / 4) % 4;
      const chipEdge = 0.48 + (Math.floor(i / 76) % 3) * 0.055;
      const chipPin = (Math.floor(i / 4) % 5) < 3;
      let chipX = chipT * 0.52;
      let chipY = chipT * 0.52;
      if (chipSide === 0) chipY = chipEdge;
      if (chipSide === 1) chipX = chipEdge;
      if (chipSide === 2) chipY = -chipEdge;
      if (chipSide === 3) chipX = -chipEdge;
      if (!chipPin) {
        const ring = 0.12 + ((i * 17) % 31) / 100;
        const angle = i * 2.399;
        chipX = Math.cos(angle) * ring;
        chipY = Math.sin(angle) * ring;
      }
      chip.push({ x: chipX, y: chipY, z: chipPin ? ((i % 7) - 3) * 0.018 : 0.12 });

      // Cube: evenly distributed points along the twelve edges of a wireframe volume.
      const edge = i % 12;
      const t = ((Math.floor(i / 12) * 37) % Math.ceil(count / 12)) / Math.ceil(count / 12);
      const sign = (v: number) => v % 2 === 0 ? -0.48 : 0.48;
      const fixedA = sign(Math.floor(edge / 4));
      const fixedB = sign(Math.floor(edge / 2));
      const varying = t * 0.96 - 0.48;
      const cubePoint = edge % 3 === 0
        ? { x: varying, y: fixedA, z: fixedB }
        : edge % 3 === 1
          ? { x: fixedA, y: varying, z: fixedB }
          : { x: fixedA, y: fixedB, z: varying };
      cube.push(cubePoint);

      // Double helix: two interwoven strands with subtle connecting rungs.
      const helixT = (i / count) * Math.PI * 7;
      const strand = i % 2 === 0 ? 0 : Math.PI;
      helix.push({
        x: Math.cos(helixT + strand) * 0.36,
        y: ((i / count) - 0.5) * 1.35,
        z: Math.sin(helixT + strand) * 0.36,
      });

      // Three stacked server units, each with a front panel and depth.
      const unit = i % 3;
      const serverT = ((Math.floor(i / 3) * 29) % Math.ceil(count / 3)) / Math.ceil(count / 3);
      const serverFace = Math.floor(i / 3) % 4;
      const serverX = (serverT - 0.5) * 0.92;
      const serverY = (unit - 1) * 0.43 + (((Math.floor(i / 3) % 7) - 3) * 0.008);
      const serverZ = serverFace === 0 ? 0.34 : serverFace === 1 ? -0.34 : (serverFace === 2 ? serverT - 0.5 : 0.34);
      servers.push({
        x: serverFace === 1 ? -serverX : serverFace === 2 ? -0.46 : serverFace === 3 ? 0.46 : serverX,
        y: serverY,
        z: serverZ,
      });
    }

    const routes = [
      [.12, .38], [.38, .67], [.67, .86], [.22, .79], [.08, .91],
      [.48, .94], [.17, .73], [.31, .88], [.55, .96], [.04, .61],
      [.27, .58], [.72, .93],
      ...Array.from({ length: 42 }, (_, i) => {
        const from = ((i * 37 + 11) % 97) / 100;
        const to = ((i * 61 + 43) % 97) / 100;
        return [from, to];
      }),
    ];
    const links = Array.from({ length: mobile ? 150 : 260 }, (_, i) => [
      (i * 29 + 7) % count,
      (i * 71 + 113) % count,
    ]);

    let rotation = -0.32;
    let tilt = -0.12;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastTime = 0;
    let ripple: { x: number; y: number; start: number } | null = null;
    const pointer = { x: -1000, y: -1000, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const smooth = (t: number) => {
      const v = Math.max(0, Math.min(1, t));
      return v * v * (3 - 2 * v);
    };

    const project = (
      p: { x: number; y: number; z: number },
      radius: number,
      cx: number,
      cy: number,
    ) => {
      const co = Math.cos(rotation);
      const si = Math.sin(rotation);
      const x = p.x * co - p.z * si;
      const z = p.x * si + p.z * co;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const y = p.y * ct - z * st;
      const depth = p.y * st + z * ct;
      const scale = 2.8 / (2.8 - depth * 0.42);
      return {
        x: cx + x * radius * scale,
        y: cy + y * radius * scale,
        z: depth,
      };
    };

    const draw = (time: number) => {
      const delta = lastTime ? Math.min(0.032, (time - lastTime) / 1000) : 0.016;
      lastTime = time;
      elapsed += delta;
      ctx.clearRect(0, 0, width, height);

      const radius = Math.min(width * 0.47, height * 0.52, mobile ? 145 : 172);
      const cx = width * 0.49;
      const cy = height * 0.52;
      if (!dragging && !reduced) rotation += delta * 0.10;

      // Seven technical formations morph from one shared particle population.
      // Globe, network ring, data stream, microchip, wireframe cube, double helix, server stack.
      const formations = [points, torus, flow, chip, cube, helix, servers];
      const cycle = elapsed % 56;
      const mode = Math.floor(cycle / 8);
      const nextMode = (mode + 1) % formations.length;
      const phase = cycle % 8;
      const transition = smooth((phase - 5.6) / 2.4);
      const activeSet = formations[mode];
      const targetSet = formations[nextMode];
      const projected = new Array<{ x: number; y: number; z: number }>(count);

      for (let i = 0; i < count; i++) {
        const a = activeSet[i];
        const b = targetSet[i];
        const base = project({
          x: mix(a.x, b.x, transition),
          y: mix(a.y, b.y, transition),
          z: mix(a.z, b.z, transition),
        }, radius, cx, cy);

        // Cursor repulsion with damped spring recovery to each particle's home position.
        const dx = base.x + offsetsX[i] - pointer.x;
        const dy = base.y + offsetsY[i] - pointer.y;
        const distanceSq = dx * dx + dy * dy;
        // A wider, stronger cursor field makes the particle surface visibly bend
        // around the pointer, while the softer spring lets the deformation breathe.
        const reach = mobile ? 135 : 185;
        if (pointer.active && distanceSq < reach * reach) {
          const distance = Math.sqrt(distanceSq) || 1;
          const influence = 1 - distance / reach;
          const force = Math.pow(influence, 0.85) * (mobile ? 165 : 225);
          velocityX[i] += (dx / distance) * force * delta * 10;
          velocityY[i] += (dy / distance) * force * delta * 10;
        }
        velocityX[i] += -offsetsX[i] * 18 * delta;
        velocityY[i] += -offsetsY[i] * 18 * delta;
        const damping = Math.exp(-7.2 * delta);
        velocityX[i] *= damping;
        velocityY[i] *= damping;
        offsetsX[i] += velocityX[i] * delta;
        offsetsY[i] += velocityY[i] * delta;
        projected[i] = {
          x: base.x + offsetsX[i],
          y: base.y + offsetsY[i],
          z: base.z,
        };
      }

      if (mode === 0 || (nextMode === 0 && transition > 0.65)) {
        ctx.strokeStyle = "rgba(115,151,255,.10)";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(124,153,255,.13)";
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius, radius * 0.34, 0, 0, Math.PI * 2);
        ctx.ellipse(cx, cy, radius * 0.66, radius, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (mode === 0 || (nextMode === 0 && transition > 0.2)) {
        routes.forEach(([from, to], i) => {
          const a = projected[Math.floor(from * (count - 1))];
          const b = projected[Math.floor(to * (count - 1))];
          if (a.z < -0.18 || b.z < -0.18) return;
          const pa = activeSet[Math.floor(from * (count - 1))];
          const pb = activeSet[Math.floor(to * (count - 1))];
          const mx = pa.x + pb.x;
          const my = pa.y + pb.y;
          const mz = pa.z + pb.z;
          const ml = Math.hypot(mx, my, mz) || 1;
          const lift = 1.10 + (i % 4) * 0.045;
          const control = project({
            x: (mx / ml) * lift,
            y: (my / ml) * lift,
            z: (mz / ml) * lift,
          }, radius, cx, cy);
          const color = i % 9 === 0
            ? "rgba(255,91,77,.82)"
            : i % 5 === 0 ? "rgba(255,157,75,.82)" : "rgba(93,139,255,.62)";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(control.x, control.y, b.x, b.y);
          ctx.strokeStyle = color;
          ctx.lineWidth = i % 9 === 0 || i % 5 === 0 ? 1.15 : 0.95;
          ctx.stroke();
          const t = reduced ? 0.55 : (time * 0.00034 + i * 0.13) % 1;
          const px = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * control.x + t * t * b.x;
          const py = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * control.y + t * t * b.y;
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = i % 9 === 0 ? "#ff6256" : i % 5 === 0 ? "#ffad63" : "#9eb5ff";
          ctx.fill();
        });
      } else {
        // Sparse connections reveal a neural-network structure in the transformed field.
        ctx.lineWidth = 0.7;
        links.forEach(([from, to], i) => {
          const a = projected[from];
          const b = projected[to];
          if (a.z < -0.12 || b.z < -0.12) return;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = i % 11 === 0
            ? "rgba(255,157,95,.38)"
            : "rgba(110,151,255,.20)";
          ctx.stroke();
        });
      }

      for (let i = 0; i < count; i++) {
        const p = projected[i];
        if (p.z < -0.12) continue;
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const near = pointer.active && dx * dx + dy * dy < 28 * 28;
        const alpha = 0.25 + Math.max(0, p.z) * 0.68;
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? 2.2 : 0.8 + Math.max(0, p.z) * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = near ? "#fff" : "rgba(139,169,255," + alpha + ")";
        ctx.fill();
      }

      // Click ripple expands through the particle field and fades smoothly.
      if (ripple) {
        const age = (time - ripple.start) / 1000;
        if (age > 1.15) {
          ripple = null;
        } else {
          const progress = age / 1.15;
          const ring = progress * Math.max(width, height) * 0.52;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ring, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(151,181,255," + ((1 - progress) * 0.52) + ")";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      if (!reduced) frame = requestAnimationFrame(draw);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (dragging) {
        rotation += (e.clientX - lastX) * 0.008;
        tilt = Math.max(-0.7, Math.min(0.7, tilt + (e.clientY - lastY) * 0.004));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const up = () => { dragging = false; };
    const click = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripple = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        start: performance.now(),
      };
    };
    const leave = () => {
      pointer.active = false;
      pointer.x = -1000;
      pointer.y = -1000;
      dragging = false;
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("click", click);
    if (reduced) draw(0);
    else frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("click", click);
    };
  }, []);

  return (
    <div className="digital-globe" aria-label="Interactive particle globe, neural network, data flow, microchip, cube, double helix and server visual">
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveRole((current) => (current + 1) % heroRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://sharjeeljamal.vercel.app/#webpage",
            name: "Sharjeel Jamal | IT Product Support Specialist",
            description:
              "Professional portfolio of Sharjeel Jamal, an IT Product Support Specialist in Karachi, Pakistan, with experience in enterprise IT support, product troubleshooting and field operations.",
            url: "https://sharjeeljamal.vercel.app/",
            inLanguage: "en-PK",
            isPartOf: { "@id": "https://sharjeeljamal.vercel.app/#website" },
            about: { "@id": "https://sharjeeljamal.vercel.app/#person" },
          }),
        }}
      />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="/" onClick={closeMenu} aria-label="Sharjeel Jamal home">
          <Image className="brand-logo" src="/icon.svg" alt="Sharjeel Jamal logo" width={38} height={38} priority />
          <span className="brand-name">Sharjeel Jamal<span className="brand-dot">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {[
            ["About", "/about", "about"],
            ["Experience", "/experience", "experience"],
            ["Expertise", "/expertise", "expertise"],
            ["Education", "/education", "education"],
          ].map(([label, href, id]) => (
            <a
              key={id}
              href={href}
              className="nav-link"
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a className="nav-contact" href="/contact" onClick={closeMenu}>
            Let&apos;s connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orbit orbit-one" aria-hidden="true" />
          <div className="hero-orbit orbit-two" aria-hidden="true" />
          <div className="hero-inner">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            >
              <motion.div className="availability" variants={reveal}>
                <span className="availability-dot" />
                IT PRODUCT SUPPORT SPECIALIST · KARACHI, PAKISTAN
              </motion.div>
              <motion.h1 variants={reveal}>
                Sharjeel Jamal<span>.</span>
              </motion.h1>
              <motion.div className="hero-role" variants={reveal} aria-live="polite" aria-atomic="true">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroRoles[activeRole]}
                    initial={{ opacity: 0, y: 13 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -13 }}
                    transition={{ duration: 0.32, ease: "easeOut" }}
                  >
                    {heroRoles[activeRole]}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
              <motion.p className="hero-description" variants={reveal}>
                I&apos;m Sharjeel, an IT Product Support Specialist in Karachi, Pakistan. I support enterprise products and technology through structured troubleshooting, clear communication and practical technical operations.
              </motion.p>
              <motion.div className="hero-actions" variants={reveal}>
                <a className="button button-primary" href="#experience">
                  Explore my experience <ArrowUpRight size={17} />
                </a>
                <a className="hero-email-cta" href="mailto:sharjeelshah0342@gmail.com" aria-label="Get in touch by email">
                  <Mail size={17} strokeWidth={1.8} />
                  <span>Get in touch</span>
                  <ArrowUpRight className="hero-email-arrow" size={15} strokeWidth={2} />
                </a>
              </motion.div>

            </motion.div>

            <motion.aside
              className="hero-visual"
              initial={{ opacity: 0, y: 28, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Technology operations visual"
            >
              <div className="visual-main visual-globe-main">
                <DigitalGlobe />
              </div>
            </motion.aside>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="intro-band" id="about">
          <div className="content-wrap about-layout">
            <div className="about-heading">
              <span className="eyebrow">A little about me</span>
              <h2>Technology should make work <span>easier.</span></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                Good support is more than fixing an issue. It starts with understanding
                the system, listening to the people using it and finding a practical way forward.
              </p>
              <p className="about-detail">
                My experience spans product support, field engineering and technical
                operations. I enjoy working close to both the technology and the people
                who rely on it — keeping communication clear and solutions useful.
              </p>
              <div className="about-principles" aria-label="Working principles">
                <span>Understand the issue</span>
                <span>Resolve with clarity</span>
                <span>Improve the experience</span>
              </div>
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="content-wrap">
            <SectionIntro
              eyebrow="The journey so far"
              title="Experience that works in the real world."
              note="A career built around supporting technology where it matters — in products, on-site environments and everyday operations."
            />
            <div className="experience-list">
              {experience.map((item, index) => (
                <motion.article
                  className="experience-item"
                  aria-label={`${item.role} at ${item.company}`}
                  key={item.role}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.18 }}
                  variants={reveal}
                  transition={{ duration: 0.55, delay: index * 0.04 }}
                >
                  <div className="experience-card">
                    <div className="company-lockup">
                      <div className="company-logo">
                        <Image
                          src={item.logo}
                          alt={item.company + " logo"}
                          width={112}
                          height={58}
                          sizes="112px"
                          className="company-logo-image"
                        />
                      </div>
                      <div className="company-copy">
                        <span className={item.kind === "current" ? "role-status is-current" : "role-status"}>
                          {item.kind === "current" ? "CURRENT ROLE" : "PREVIOUS ROLE"}
                        </span>
                        <h3>{item.role}</h3>
                        <p>{item.company} <span>·</span> {item.location}</p>
                      </div>
                    </div>
                    <div className="experience-detail">
                      <span className="period">{item.period}</span>
                      <p>{item.description}</p>
                      <div className="tag-row">
                        {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </div>
                    <ArrowUpRight className="experience-arrow" size={19} />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="expertise-section section-pad" id="expertise">
          <div className="content-wrap">
            <SectionIntro
              eyebrow="What I bring"
              title="A practical mix of skills."
              note="From diagnosing a device on-site to supporting enterprise products, these are the capabilities I bring to the work."
            />
            <div className="expertise-list">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;
                return (
                  <motion.article
                    className="expertise-row"
                    key={group.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={reveal}
                    transition={{ duration: 0.45, delay: index * 0.04 }}
                  >
                    <div className="expertise-main">
                      <div className="expertise-title">
                        <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                        <h3>{group.title}</h3>
                      </div>
                      <p>{group.intro}</p>
                    </div>
                    <ul className="expertise-skills">
                      {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="education-section section-pad" id="education">
          <div className="content-wrap education-layout">
            <div>
              <SectionIntro
                eyebrow="Learning"
                title="Education & credentials."
                note="A foundation shaped by technical study, continued learning and communication."
              />
              <div className="education-list">
                <article className="education-item" aria-label="Bachelor's degree in Mechanical">
                  <span className="education-logo"><Image src="/assets/simt-logo.jpg" alt="SIMT logo" width={58} height={58} sizes="58px" /></span>
                  <div>
                    <span className="education-date">2021 — DECEMBER 2025 · GRADE B-</span>
                    <h3>Bachelor&apos;s Degree — BS Mechanical</h3>
                    <p>Sindh Institute of Management & Technology (SIMT), Karachi</p>
                  </div>
                </article>
                <article className="education-item" aria-label="Master's degree in Islamic Studies">
                  <span className="education-logo">
                    <Image src="/assets/images.jpg" alt="Tanzeemul Madaris Pakistan logo" width={52} height={52} />
                  </span>
                  <div>
                    <span className="education-date">APRIL 2023 — MARCH 2025 · GRADE B</span>
                    <h3>Master&apos;s Degree — Islamic Studies</h3>
                    <p>Tanzeemul Madaris Pakistan</p>
                  </div>
                </article>
              </div>
            </div>
            <aside className="credentials-panel">
              <span className="eyebrow">Additional learning</span>
              <div className="credential">
                <span className="credential-mark"><Check size={16} /></span>
                <div>
                  <strong>Graphic Design & Video Editing</strong>
                  <p>DigiSkills · Online</p>
                </div>
              </div>
              <div className="credential">
                <span className="credential-mark"><Check size={16} /></span>
                <div>
                  <strong>English Language Certificate</strong>
                  <p>Suffa English Language Center · 2019</p>
                </div>
              </div>
              <div className="credentials-note">
                <Wrench size={17} />
                <span>Always learning. Always improving the way technology is supported.</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="content-wrap contact-inner">
            <div className="contact-copy">
              <span className="eyebrow">Have something in mind?</span>
              <h2>Let&apos;s make technology <span>work better.</span></h2>
              <p>
                For professional opportunities, collaboration or a conversation about
                technology and support, feel free to reach out.
              </p>
              <a className="contact-email" href="mailto:sharjeelshah0342@gmail.com">
                <Mail size={17} /> sharjeelshah0342@gmail.com <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="social-panel">
              <span className="social-panel-label">FIND ME AROUND THE WEB</span>
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    key={social.label}
                    style={{ "--social-color": social.color } as React.CSSProperties}
                  >
                    <span className="social-icon"><Icon size={17} /></span>
                    <span className="social-text"><strong>{social.label}</strong><small>{social.detail}</small></span>
                    <ArrowUpRight className="social-arrow" size={17} />
                  </a>
                );
              })}
              <div className="contact-location"><MapPin size={15} /> Korangi #4, Karachi, Pakistan</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="/" aria-label="Sharjeel Jamal home"><Image src="/icon.svg" alt="Sharjeel Jamal logo" width={34} height={34} /></a>
        <p>© {new Date().getFullYear()} Sharjeel Jamal. Built with care.</p>
        <a className="back-top" href="/">Back to home <ChevronDown size={15} /></a>
      </footer>
    </>
  );
}