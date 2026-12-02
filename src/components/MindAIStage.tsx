"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    __entryGuard?: ReturnType<typeof setTimeout>;
  }
}

export default function MindAIStage() {
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // 1. Entrance Animation (Web Animations API)
  useEffect(() => {
    const d = document.documentElement;
    if (!("animate" in Element.prototype)) return;
    try {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        d.removeAttribute("data-anim");
        return;
      }
    } catch {
      // ignore matchMedia errors
    }

    const stage = stageRef.current;
    const v = videoRef.current;
    if (!stage) return;

    const HERO = "cubic-bezier(.16,1,.3,1)";
    const TYPE = "cubic-bezier(.3,.7,.55,1)";
    const UI = "cubic-bezier(.3,.7,.55,1)";

    let fired = false;
    let cancelled = false;
    const tweens: Animation[] = [];

    const anim = (
      el: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions
    ) => {
      if (!el) return;
      if (getComputedStyle(el).display === "none") return;
      const t = el.animate(keyframes, { ...options, fill: "both" });
      tweens.push(t);
    };

    const run = () => {
      if (fired || cancelled) return;
      fired = true;

      anim(
        stage.querySelector(".bust"),
        [
          { opacity: 0, scale: "1.028" },
          { opacity: 1, scale: "1" },
        ],
        { duration: 1250, delay: 50, easing: HERO }
      );

      anim(
        stage.querySelector(".logo"),
        [
          { opacity: 0, scale: "0.9" },
          { opacity: 1, scale: "1" },
        ],
        { duration: 550, delay: 300, easing: UI }
      );

      stage.querySelectorAll(".nav a").forEach((el, i) => {
        anim(
          el,
          [
            { opacity: 0, translate: "0 -8rem" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 500, delay: 380 + i * 40, easing: UI }
        );
      });

      stage.querySelectorAll(".burger, .moon, .mode").forEach((el, i) => {
        anim(
          el,
          [
            { opacity: 0, translate: "0 -8rem" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 500, delay: 440 + i * 60, easing: UI }
        );
      });

      stage.querySelectorAll(".headline .ln").forEach((el, i) => {
        anim(
          el,
          [{ translate: "0 105%" }, { translate: "0 0" }],
          { duration: 660, delay: 580 + i * 110, easing: TYPE }
        );
      });

      anim(
        stage.querySelector(".blurb"),
        [
          { opacity: 0, translate: "0 12rem" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 620, delay: 920, easing: UI }
      );

      anim(
        stage.querySelector(".instruments"),
        [
          { opacity: 0, translate: "0 12rem" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 620, delay: 1060, easing: UI }
      );

      Promise.allSettled(tweens.map((t) => t.finished)).then(() => {
        if (cancelled) return;
        if (window.__entryGuard !== undefined) {
          clearTimeout(window.__entryGuard);
        }
        d.setAttribute("data-anim", "done");
        tweens.forEach((t) => t.cancel());
        requestAnimationFrame(() => {
          if (!cancelled) d.removeAttribute("data-anim");
        });
      });
    };

    const go = () => {
      if (!fired && !cancelled) requestAnimationFrame(run);
    };

    const videoReady = new Promise<void>((resolve) => {
      if (!v || v.readyState >= 2) {
        resolve();
        return;
      }
      const done = () => resolve();
      v.addEventListener("loadeddata", done, { once: true });
      v.addEventListener("error", done, { once: true });
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.all([fontsReady, videoReady]).then(go);
    const floorTimer = setTimeout(go, 400);

    return () => {
      cancelled = true;
      clearTimeout(floorTimer);
      tweens.forEach((t) => t.cancel());
    };
  }, []);

  // 2. Mobile Menu
  useEffect(() => {
    const d = document.documentElement;
    const burger = burgerRef.current;
    const nav = navRef.current;
    if (!burger || !nav) return;

    const closeMenu = () => {
      d.removeAttribute("data-menu");
      burger.setAttribute("aria-expanded", "false");
    };

    const onBurgerClick = (e: MouseEvent) => {
      e.stopPropagation();
      const isOpen = d.getAttribute("data-menu") === "open";
      if (isOpen) {
        closeMenu();
      } else {
        d.setAttribute("data-menu", "open");
        burger.setAttribute("aria-expanded", "true");
      }
    };

    const onDocClick = (e: MouseEvent) => {
      if (d.getAttribute("data-menu") !== "open") return;
      if (e.target instanceof Node && !nav.contains(e.target)) {
        closeMenu();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && d.getAttribute("data-menu") === "open") {
        closeMenu();
        burger.focus();
      }
    };

    const onNavClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("a")) {
        closeMenu();
      }
    };

    burger.addEventListener("click", onBurgerClick);
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    nav.addEventListener("click", onNavClick);

    return () => {
      burger.removeEventListener("click", onBurgerClick);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
      nav.removeEventListener("click", onNavClick);
    };
  }, []);

  // 3. The Figure's Turn — Mouse-Scrub Video (independent of entrance)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    try {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        v.pause();
        return;
      }
    } catch {
      // ignore matchMedia errors
    }

    let hasFineHover = true;
    try {
      hasFineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
    } catch {
      // assume fine hover if matchMedia unsupported
    }

    if (!hasFineHover) {
      const playClip = () => {
        v.play().catch(() => {});
      };
      if (v.readyState >= 3) {
        playClip();
      } else {
        v.addEventListener("canplay", playClip, { once: true });
      }
      return () => {
        v.removeEventListener("canplay", playClip);
      };
    }

    const SENSITIVITY = 0.8;
    const EPSILON = 0.04;
    let prevX: number | null = null;
    let targetTime = 0;
    let seeking = false;
    let requested = -1;

    const duration = () =>
      Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 0;

    const clamp = (val: number, min: number, max: number) =>
      Math.min(max, Math.max(min, val));

    const pump = () => {
      if (seeking || Math.abs(targetTime - v.currentTime) < EPSILON) return;
      seeking = true;
      requested = targetTime;
      try {
        v.currentTime = targetTime;
      } catch {
        seeking = false;
      }
    };

    const onSeeked = () => {
      seeking = false;
      if (targetTime !== requested) pump();
    };

    const onMouseMove = (e: MouseEvent) => {
      const d = duration();
      if (prevX === null || !d) {
        prevX = e.clientX;
        return;
      }
      const delta = prevX - e.clientX;
      prevX = e.clientX;
      if (!delta) return;
      const t = targetTime + (delta / window.innerWidth) * SENSITIVITY * d;
      targetTime = clamp(t, 0, d);
      pump();
    };

    const resetAnchor = () => {
      prevX = null;
    };

    const onVisibilityChange = () => {
      if (document.hidden) resetAnchor();
    };

    v.pause();
    const anchor = () => {
      targetTime = v.currentTime;
      if (!v.currentTime) {
        v.currentTime = 0.001;
      }
    };
    v.addEventListener("loadeddata", anchor, { once: true });
    if (v.readyState >= 2) anchor();

    v.addEventListener("seeked", onSeeked);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", resetAnchor);
    window.addEventListener("blur", resetAnchor);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      v.removeEventListener("loadeddata", anchor);
      v.removeEventListener("seeked", onSeeked);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", resetAnchor);
      window.removeEventListener("blur", resetAnchor);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // 4. Key out light video backdrop on canvas so avatar renders cleanly on black
  useEffect(() => {
    const v = videoRef.current;
    const canvas = canvasRef.current;
    if (!v || !canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let visited = new Uint8Array(0);
    let queue = new Int32Array(0);
    let rafId = 0;

    const drawFrame = () => {
      if (v.readyState < 2 || !v.videoWidth || !v.videoHeight) return;
      const targetW = Math.min(720, v.videoWidth);
      const targetH = Math.round((targetW / v.videoWidth) * v.videoHeight);
      if (w !== targetW || h !== targetH) {
        w = targetW;
        h = targetH;
        canvas.width = w;
        canvas.height = h;
        visited = new Uint8Array(w * h);
        queue = new Int32Array(w * h);
      }

      ctx.drawImage(v, 0, 0, w, h);
      let img: ImageData;
      try {
        img = ctx.getImageData(0, 0, w, h);
      } catch {
        return;
      }

      const data = img.data;
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];
      const T = 36;

      visited.fill(0);
      let head = 0;
      let tail = 0;

      const isBackdrop = (i: number) => {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const d = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
        if (d >= T) return false;
        const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
        const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
        return maxC - minC < 38;
      };

      const trySeed = (p: number) => {
        if (visited[p]) return;
        if (isBackdrop(p * 4)) {
          visited[p] = 1;
          queue[tail++] = p;
        }
      };

      for (let x = 0; x < w; x++) {
        trySeed(x);
      }
      for (let y = 0; y < h; y++) {
        trySeed(y * w);
        trySeed(y * w + (w - 1));
      }

      while (head < tail) {
        const p = queue[head++];
        const x = p % w;
        const y = (p - x) / w;
        if (x > 0) trySeed(p - 1);
        if (x < w - 1) trySeed(p + 1);
        if (y > 0) trySeed(p - w);
        if (y < h - 1) trySeed(p + w);
      }

      for (let p = 0; p < w * h; p++) {
        const i = p * 4;
        if (visited[p]) {
          data[i + 3] = 0;
        } else {
          const x = p % w;
          const y = (p - x) / w;
          const bgNeighbors =
            (x > 0 && visited[p - 1] ? 1 : 0) +
            (x < w - 1 && visited[p + 1] ? 1 : 0) +
            (y > 0 && visited[p - w] ? 1 : 0) +
            (y < h - 1 && visited[p + w] ? 1 : 0);
          if (bgNeighbors > 0) {
            const d =
              Math.abs(data[i] - bgR) +
              Math.abs(data[i + 1] - bgG) +
              Math.abs(data[i + 2] - bgB);
            if (d < 85) {
              const t = Math.max(0.25, Math.min(1, (d - 10) / 75));
              data[i + 3] = Math.round(t * 255);
            }
          }
        }
      }

      ctx.putImageData(img, 0, 0);
      v.classList.add("is-hidden-by-canvas");
    };

    const tick = () => {
      drawFrame();
      if (!v.paused && !v.ended) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPlay = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onStop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    v.addEventListener("loadeddata", drawFrame);
    v.addEventListener("seeked", drawFrame);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onStop);
    v.addEventListener("ended", onStop);

    if (v.readyState >= 2) drawFrame();
    if (!v.paused && !v.ended) onPlay();

    return () => {
      onStop();
      v.removeEventListener("loadeddata", drawFrame);
      v.removeEventListener("seeked", drawFrame);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onStop);
      v.removeEventListener("ended", onStop);
      v.classList.remove("is-hidden-by-canvas");
    };
  }, []);

  return (
    <section id="top" className="stage" ref={stageRef}>
      <div className="bg-title" aria-hidden="true">
        Hello, I&apos;m Dhanish
      </div>

      <div
        className="bust"
        role="img"
        aria-label="Translucent iridescent figure with light tracing through it, turning to its left"
      >
        <video
          ref={videoRef}
          className="bust-v"
          crossOrigin="anonymous"
          muted
          playsInline
          loop
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden="true"
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/24f3c998-86fb-4f1d-9906-07c7fa740f8a.mp4"
        />
        <canvas ref={canvasRef} className="bust-v" aria-hidden="true" />
      </div>

      <button
        ref={burgerRef}
        type="button"
        className="burger pin pin-tl"
        aria-label="Menu"
        aria-expanded="false"
        aria-controls="primary-nav"
      >
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="3" y="8.4" width="18" height="1.7" rx=".85" />
          <rect x="3" y="13.9" width="18" height="1.7" rx=".85" />
        </svg>
      </button>

      <nav ref={navRef} id="primary-nav" className="nav pin pin-tl" aria-label="Primary">
        <ul>
          <li>
            <a href="#about" className="lead">
              About
            </a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
        </ul>
        <ul className="col-b">
          <li>
            <a href="#projects" className="lead">
              Projects
            </a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>


      <h1 className="headline pin pin-ml"><span className="l1"><span className="ln"><span className="w1">Where</span> <span className="w2">Your</span> <span className="w3">Mind</span></span></span><span className="l2"><span className="ln"><span className="w4">Meets</span> <span className="w5">the</span> <b>Impossible</b></span></span></h1>

      <p className="blurb pin pin-mr">
        Dhanish Marudhu M — <b>Full Stack</b> Developer crafting scalable APIs, real-time trading systems, and modern web apps.
      </p>

      <div className="instruments">
        <a
          href="/api/resume"
          className="resume-button pin pin-tr"
          download
        >
          Get Resume
        </a>

        <div className="tags pin pin-br">
          <a href="#skills" className="tag">
            Full Stack
          </a>
          <a href="#experience" className="tag">
            Blockchain
          </a>
          <a href="#projects" className="tag">
            AI Dev
          </a>
        </div>
      </div>
    </section>
  );
}
