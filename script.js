/*───────────────────────────────────────────────────────────*\
Project 4 — Scrolling Text Animation
- Infinite marquee
- Direction changes based on scrolltrigger.direction
\*───────────────────────────────────────────────────────────*/

function project4_marqueeScrollTrigger() {
  const marque = gsap
    .to(".marque", {
      xPercent: -100,
      ease: "none",
      repeat: -1,
      duration: 4,
    })
    .totalProgress(0.5);

  const arrow = gsap.to(".marque i", { rotate: 180 });

  ScrollTrigger.create({
    onUpdate(self) {
      if (self.direction === 1) {
        marque.play();
        arrow.play();
      } else {
        marque.reverse();
        arrow.reverse();
      }
    },
  });

  /* alternative (wheel-based) — kept for reference

  const marqueAnimation = () => {
    window.addEventListener("wheel", (dets) => {
      if (dets.deltaY > 0) {
        gsap.to("#marque", {
          transform: "translateX(-200%)",
          repeat: -1,
          duration: 4,
          ease: "none",
        });
  
        gsap.to("#marque i", {
          rotate: 180,
        });
      } else {
        gsap.to("#marque", {
          transform: "translateX(0%)",
          repeat: -1,
          duration: 4,
          ease: "none",
        });
  
        gsap.to("#marque i", {
          rotate: 0,
        });
      }
    });
  };
  
  marqueAnimation();
  */
}

project4_marqueeScrollTrigger();

/*───────────────────────────────────────────────────────────*\
  Project 3 — Timeline Animations
  - Paused timeline
  - Play / Reverse with clicks
\*───────────────────────────────────────────────────────────*/

function project3_timelineMenu() {
  // timeline
  const tl = gsap.timeline();

  // animations
  tl.to("#section1 nav", {
    right: 0,
    duration: 0.7,
  });

  tl.from("#section1 h3", {
    x: 150,
    duration: 0.7,
    stagger: 0.3,
    opacity: 0,
  });

  tl.from("#section1 nav i", {
    opacity: 0,
  });

  // controls
  tl.pause();

  const openBtn = document.querySelector("#section1 div i");
  const closeBtn = document.querySelector("#section1 nav i");

  if (openBtn) openBtn.addEventListener("click", () => tl.play());
  if (closeBtn) closeBtn.addEventListener("click", () => tl.reverse());
}

project3_timelineMenu();

/*───────────────────────────────────────────────────────────*\
  Project 2 — Text Animation
  - Split text into spans left/right
  - Animate each half with stagger
\*───────────────────────────────────────────────────────────*/

function project2_splitTextAnimation() {
  const breakText = () => {
    const text = document.querySelector("#section1 h1");
    if (!text) return;

    const textArray = text.textContent.split("");
    const halfValue = textArray.length / 2;

    let clutter = "";

    textArray.forEach((char, i) => {
      if (i < halfValue) {
        clutter += `<span class="left">${char}</span>`;
      } else {
        clutter += `<span class="right">${char}</span>`;
      }
    });

    text.innerHTML = clutter;
  };

  breakText();

  gsap.from(".left", {
    y: 80,
    duration: 0.6,
    delay: 0.3,
    stagger: 0.15,
    opacity: 0,
  });

  gsap.from(".right", {
    y: 80,
    duration: 0.6,
    delay: 0.3,
    stagger: -0.15,
    opacity: 0,
  });
}

project2_splitTextAnimation();

/*───────────────────────────────────────────────────────────*\
  Project 1 — Custom Cursor + SVG Reveal (Mask + Turbulence)
  - Cursor follows the mouse
  - Hover: enables turbulence effect
  - Click: reveals/hides image with circular mask
\*───────────────────────────────────────────────────────────*/

function project1_customCursorReveal() {
  const $ = (s) => document.querySelector(s);

  const cursor = $("#cursor");
  const imageDiv = $("#imageDiv");
  const revealSvg = $("#revealSvg");
  const circle = $("#maskCircle");
  const turb = $("#turbulence");

  if (!cursor || !imageDiv || !revealSvg || !circle || !turb) return;

  let radius = 0;
  let revealed = false;

  const getFinalRadius = () => {
    const { width, height } = imageDiv.getBoundingClientRect();
    return Math.hypot(width, height);
  };

  const toSvgPoint = (x, y) => {
    const pt = revealSvg.createSVGPoint();
    pt.x = x;
    pt.y = y;
    return pt.matrixTransform(revealSvg.getScreenCTM().inverse());
  };

  window.addEventListener("resize", () => {
    if (revealed) {
      gsap.set(circle, { attr: { r: getFinalRadius() } });
    }
  });

  // mouse move
  document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.x,
      y: e.y,
      duration: 0.3,
    });

    if (revealed || radius === 0) return;

    const p = toSvgPoint(e.clientX, e.clientY);
    gsap.to(circle, {
      attr: { cx: p.x, cy: p.y, r: radius },
      duration: 0.1,
      overwrite: "auto",
    });
  });

  // hover in
  imageDiv.addEventListener("mouseenter", () => {
    gsap.to(cursor, { autoAlpha: 0, duration: 0.15 });
    if (revealed) return;

    radius = 120;

    gsap.to(turb, {
      attr: { baseFrequency: 0.02 },
      duration: 0.6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  });

  // hover out
  imageDiv.addEventListener("mouseleave", () => {
    gsap.to(cursor, { autoAlpha: 1, duration: 0.15 });
    if (revealed) return;

    radius = 0;

    gsap.to(circle, { attr: { r: 0 }, duration: 0.2 });
    gsap.killTweensOf(turb);
    turb.setAttribute("baseFrequency", "0.012");
  });

  // click toggle
  imageDiv.addEventListener("click", () => {
    revealed = !revealed;

    gsap.killTweensOf(turb);
    turb.setAttribute("baseFrequency", "0.012");

    gsap.to(circle, {
      attr: { r: revealed ? getFinalRadius() : 0 },
      duration: revealed ? 0.8 : 0.4,
      ease: "power3.out",
    });
  });
}

project1_customCursorReveal();

/*───────────────────────────────────────────────────────────*\
  SVG Animations — Part 3
  - Responsive path based on the SVG real width 
  - Mouse deforms the quadratic control point (Q)
  - Mouseleave returns with elastic easing
\*───────────────────────────────────────────────────────────*/

function part3_svgString() {
  const svg = document.querySelector("#svg");
  const pathEl = document.querySelector("#path");
  if (!svg || !pathEl) return;

  function setInitialPath() {
    const w = svg.clientWidth;
    const d = `M 0 100 Q ${w / 2} 100 ${w} 100`;
    pathEl.setAttribute("d", d);
    return d;
  }

  let initialPath = setInitialPath();

  window.addEventListener("resize", () => {
    initialPath = setInitialPath();
  });

  // mouse move: deform
  svg.addEventListener("mousemove", (e) => {
    const rect = svg.getBoundingClientRect();
    const x = e.x - rect.left;
    const y = e.y - rect.top;

    const w = svg.clientWidth;
    const d = `M 0 100 Q ${x} ${y} ${w} 100`;

    gsap.to(pathEl, {
      attr: { d },
      duration: 0.3,
      ease: "power3.out",
    });
  });

  // mouse leave: back to base
  svg.addEventListener("mouseleave", () => {
    gsap.to(pathEl, {
      attr: { d: initialPath },
      duration: 1.5,
      ease: "elastic.out(1, 0.2)",
    });
  });

  /* 
  old version (fixed coords) — kept for reference
  
  var initialPath = "M 10 100 Q 250 100 490 100";
  var finalPath = "M 10 100 Q 250 100 490 100";
  
  var string = document.querySelector("#string");
  
  string.addEventListener("mousemove", function (dets) {
    path = `M 10 100 Q ${dets.x} ${dets.y} 490 100`;
  
    gsap.to("svg path", {
      attr: { d: path },
      duration: 0.3,
      ease: "power3.out",
    });
  });
  
  string.addEventListener("mouseleave", function () {
    gsap.to("svg path", {
      attr: { d: initialPath },
      duration: 1.5,
      ease: "elastic.out(1, 0.2)",
    });
  }); 
  */
}

part3_svgString();

/*───────────────────────────────────────────────────────────*\
  ScrollTrigger — Part 2 
  - Scroll-driven animations (triggered and scrubbed)
\*───────────────────────────────────────────────────────────*/
function part2_scrollTrigger() {
  const h1 = document.querySelector("#section5 h1");
  if (h1) {
    const textWidth = () => h1.offsetWidth;

    gsap.fromTo(
      h1,
      { x: 0 },
      {
        x: () => -textWidth(),
        ease: "none",
        scrollTrigger: {
          trigger: "#section5",
          scroller: "body",
          // markers: true,
          start: "top 20%",
          end: () => `+=${textWidth()}`,
          scrub: 1,
          pin: true,
        },
      },
    );
  }

  gsap.from("#box6", {
    scale: 0,
    delay: 1,
    duration: 2,
    rotate: 360,
    scrollTrigger: {
      trigger: "#box6",
      scroller: "body",
      // markers: true,
      start: "top 60%",
      end: "top 30%",
      scrub: 2,
    },
  });
}

part2_scrollTrigger();

/*───────────────────────────────────────────────────────────*\
  Basics — Part 1
  - Basic animation with repeat and yoyo
\*───────────────────────────────────────────────────────────*/
function part1_basics() {
  gsap.from("#box7", {
    scale: 0,
    delay: 1,
    duration: 2,
    rotate: 360,
    repeat: -1,
    yoyo: true,
  });
}

part1_basics();
