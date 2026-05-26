const introScreen = document.getElementById("introScreen");
const progressBar = document.querySelector(".intro-loading-progress");
const loadingPercent = document.querySelector(".loading-percent");
const typingText = document.querySelector(".intro-typing");
const cursorGlow = document.querySelector(".cursor-glow");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const revealItems = document.querySelectorAll(".reveal");
const skillItems = document.querySelectorAll(".skill-item");
const statNumbers = document.querySelectorAll(".stat-number");
const tiltCards = document.querySelectorAll(".tilt-card");
const certificateImages = document.querySelectorAll(".certificate-img");
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeModal = document.querySelector(".close-modal");

document.body.style.overflow = "hidden";

window.addEventListener("load", () => {
  runIntro();
});

function runIntro() {
  const text = "Launching Premium Cyberpunk Portfolio";
  let index = 0;
  let progress = 0;

  const typingInterval = setInterval(() => {
    if (!typingText) return;

    typingText.textContent += text.charAt(index);
    index++;

    if (index >= text.length) {
      clearInterval(typingInterval);
    }
  }, 55);

  const loadingInterval = setInterval(() => {
    progress++;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (loadingPercent) {
      loadingPercent.textContent = `${progress}%`;
    }

    if (progress >= 100) {
      clearInterval(loadingInterval);

      setTimeout(() => {
        if (introScreen) {
          introScreen.classList.add("hide");
        }

        document.body.style.overflow = "auto";
      }, 450);
    }
  }, 20);
}

const glowTrailContainer = document.createElement("div");
glowTrailContainer.classList.add("glow-trails");
document.body.appendChild(glowTrailContainer);

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let currentX = mouseX;
let currentY = mouseY;

document.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  createTrail(event.clientX, event.clientY);
});

function animateCursor() {
  currentX += (mouseX - currentX) * 0.12;
  currentY += (mouseY - currentY) * 0.12;

  cursorGlow.style.left = `${currentX}px`;
  cursorGlow.style.top = `${currentY}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

function createTrail(x, y) {

  const particle = document.createElement("span");

  particle.classList.add("mouse-particle");

  const size = Math.random() * 12 + 6;

  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;

  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;

  glowTrailContainer.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 900);
}

const magneticItems = document.querySelectorAll(`
  .btn,
  .portfolio-card,
  .certificate-card,
  .stat-card,
  .soft-skill-card,
  .social-icon
`);

magneticItems.forEach((item) => {

  item.addEventListener("mousemove", (event) => {

    const rect = item.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    item.style.transform = `
      translate(${x * 0.12}px, ${y * 0.12}px)
      scale(1.03)
    `;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });

});

setInterval(() => {

  cursorGlow.classList.add("cursor-glitch");

  setTimeout(() => {
    cursorGlow.classList.remove("cursor-glitch");
  }, 180);

}, 4000);
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu) {
      navMenu.classList.remove("active");
    }

    if (menuToggle) {
      menuToggle.classList.remove("active");
    }
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("active");

      if (entry.target.classList.contains("skill-item")) {
        animateSkill(entry.target);
      }

      if (entry.target.classList.contains("stat-card")) {
        const number = entry.target.querySelector(".stat-number");
        if (number) animateCounter(number);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

skillItems.forEach((item) => {
  revealObserver.observe(item);
});

function animateSkill(skillItem) {
  const fill = skillItem.querySelector(".progress-fill");
  const value = skillItem.dataset.skill;

  if (!fill || !value) return;

  fill.style.width = `${value}%`;
}

function animateCounter(counter) {
  if (counter.dataset.done === "true") return;

  counter.dataset.done = "true";

  const target = Number(counter.dataset.count);
  let current = 0;
  const speed = 35;
  const increment = Math.ceil(target / speed);

  const timer = setInterval(() => {
    current += increment;

    if (current >= target) {
      counter.textContent = `${target}+`;
      clearInterval(timer);
    } else {
      counter.textContent = `${current}+`;
    }
  }, 35);
}

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

certificateImages.forEach((image) => {
  image.addEventListener("click", () => {
    if (!modal || !modalImg) return;

    modal.classList.add("active");
    modalImg.src = image.src;
    modalImg.alt = image.alt;
    document.body.style.overflow = "hidden";
  });
});

function closeImageModal() {
  if (!modal) return;

  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

if (closeModal) {
  closeModal.addEventListener("click", closeImageModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeImageModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal();
  }
});

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + 160;

  document.querySelectorAll("section[id]").forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {

    const button = contactForm.querySelector("button");
    const originalText = button.innerHTML;

    button.innerHTML = `Pesan Terkirim <i class="fa-solid fa-check"></i>`;
    button.style.pointerEvents = "none";

    setTimeout(() => {
      button.innerHTML = originalText;
      button.style.pointerEvents = "auto";
      contactForm.reset();
    }, 1800);
  });
}
const cyberObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("active");

      const parentSection = entry.target.closest(".section-shell");

      if (parentSection) {
        parentSection.classList.add("section-active");

        setTimeout(() => {
          parentSection.classList.remove("section-active");
        }, 1300);
      }

      if (entry.target.classList.contains("skill-item")) {
        animateSkill(entry.target);
      }

      if (entry.target.classList.contains("stat-card")) {
        const number = entry.target.querySelector(".stat-number");
        if (number) animateCounter(number);
      }
    });
  },
  {
    threshold: 0.22,
  }
);

document
  .querySelectorAll(
    ".reveal, .skill-item, .stat-card, .portfolio-card, .certificate-card, .timeline-item, .contact-form-wrapper"
  )
  .forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
    cyberObserver.observe(item);
  });


const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  if (!backToTop) return;

  if (window.scrollY > 600) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", (event) => {
    const x = `${event.clientX}px`;
    const y = `${event.clientY}px`;

    const wave = document.createElement("span");
    wave.className = "theme-transition";
    wave.style.setProperty("--x", x);
    wave.style.setProperty("--y", y);

    document.body.appendChild(wave);

    themeToggle.classList.add("spin");

    setTimeout(() => {
      document.body.classList.toggle("light-mode");

      const icon = themeToggle.querySelector("i");

      if (document.body.classList.contains("light-mode")) {
        icon.className = "fa-solid fa-sun";
      } else {
        icon.className = "fa-solid fa-moon";
      }
    }, 180);

    setTimeout(() => {
      themeToggle.classList.remove("spin");
      wave.remove();
    }, 900);
  });
}

const portfolioCards = document.querySelectorAll(".portfolio-card");

portfolioCards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--x", `${x}%`);
    card.style.setProperty("--y", `${y}%`);

    const rotateX = ((e.clientY - rect.top) / rect.height - .5) * -12;
    const rotateY = ((e.clientX - rect.left) / rect.width - .5) * 12;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-18px)
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = "";

  });

});

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

  btn.addEventListener("mousemove", (e) => {

    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `
      translate(${x * .12}px, ${y * .12}px)
    `;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });

});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

document.querySelectorAll(".portfolio-card").forEach((card) => {
  let rect;
  let rafId = null;
  let mouseX = 0;
  let mouseY = 0;

  card.addEventListener("mouseenter", () => {
    rect = card.getBoundingClientRect();
  });

  card.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (rafId) return;

    rafId = requestAnimationFrame(() => {
      const x = ((mouseX - rect.left) / rect.width) * 100;
      const y = ((mouseY - rect.top) / rect.height) * 100;

      const rotateX = ((mouseY - rect.top) / rect.height - 0.5) * -8;
      const rotateY = ((mouseX - rect.left) / rect.width - 0.5) * 8;

      card.style.setProperty("--x", `${x}%`);
      card.style.setProperty("--y", `${y}%`);

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-14px)
      `;

      rafId = null;
    });
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".btn").forEach((btn) => {
  let rafId = null;
  let mx = 0;
  let my = 0;

  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();

    mx = e.clientX - rect.left - rect.width / 2;
    my = e.clientY - rect.top - rect.height / 2;

    if (rafId) return;

    rafId = requestAnimationFrame(() => {
      btn.style.transform = `
        translate(${mx * 0.08}px, ${my * 0.08}px)
        scale(1.02)
      `;

      rafId = null;
    });
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

(() => {
  const root = document.documentElement;
  const sections = [...document.querySelectorAll(".section-shell")];
  const progress = document.querySelector(".scroll-progress span");
  const variantBg = document.querySelector(".section-variant-bg");

  const palettes = {
    hero: ["0,240,255", "157,77,255"],
    about: ["79,124,255", "0,240,255"],
    skills: ["0,255,180", "79,124,255"],
    experience: ["255,193,7", "0,240,255"],
    portfolio: ["157,77,255", "0,240,255"],
    certificate: ["255,80,180", "0,240,255"],
    featured: ["0,240,255", "255,193,7"],
    contact: ["0,255,180", "157,77,255"],
  };

  function updatePageMotion() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

    if (progress) progress.style.width = `${percent}%`;

    let current = sections[0];
    const checkPoint = window.innerHeight * 0.42;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= checkPoint && rect.bottom >= checkPoint) {
        current = section;
      }
    });

    sections.forEach((section) => {
      section.classList.toggle("is-current", section === current);
    });

    if (current) {
      const id = current.id || "hero";
      const colors = palettes[id] || palettes.hero;
      root.style.setProperty("--section-color", colors[0]);
      root.style.setProperty("--section-color-2", colors[1]);
    }
  }

  window.addEventListener("scroll", updatePageMotion, { passive: true });
  window.addEventListener("resize", updatePageMotion);
  updatePageMotion();

  window.addEventListener("pointermove", (e) => {
    const x = `${(e.clientX / window.innerWidth) * 100}%`;
    const y = `${(e.clientY / window.innerHeight) * 100}%`;

    root.style.setProperty("--mx", x);
    root.style.setProperty("--my", y);

    if (variantBg) {
      variantBg.style.setProperty("--mx", x);
      variantBg.style.setProperty("--my", y);
    }
  }, { passive: true });

  const tiltTargets = document.querySelectorAll(`
    .profile-holo-card,
    .stat-card,
    .soft-skill-card,
    .portfolio-card,
    .featured-card,
    .contact-form-wrapper
  `);

  tiltTargets.forEach((card) => {
    card.classList.add("interactive-3d");

    let raf = null;
    let lastEvent = null;

    card.addEventListener("pointermove", (event) => {
      lastEvent = event;

      if (raf) return;

      raf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = lastEvent.clientX - rect.left;
        const y = lastEvent.clientY - rect.top;

        const px = x / rect.width;
        const py = y / rect.height;

        const rotateX = (py - 0.5) * -10;
        const rotateY = (px - 0.5) * 10;

        card.style.setProperty("--card-x", `${px * 100}%`);
        card.style.setProperty("--card-y", `${py * 100}%`);
        card.classList.add("is-tilting");

        card.style.transform = `
          perspective(1100px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateY(-10px)
          scale(1.015)
        `;

        raf = null;
      });
    });

    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";
      card.style.removeProperty("--card-x");
      card.style.removeProperty("--card-y");
    });
  });

  const heroTitle = document.querySelector(".hero-title");

  if (heroTitle) {
    heroTitle.addEventListener("pointerenter", () => {
      heroTitle.classList.remove("glitch-now");
      void heroTitle.offsetWidth;
      heroTitle.classList.add("glitch-now");
    });
  }

  const certificateTrack = document.querySelector(".certificate-track");

  if (certificateTrack) {
    let isDown = false;
    let startX = 0;
    let startScroll = 0;

    certificateTrack.addEventListener("pointerdown", (e) => {
      isDown = true;
      certificateTrack.classList.add("dragging");
      certificateTrack.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startScroll = certificateTrack.scrollLeft;
    });

    certificateTrack.addEventListener("pointermove", (e) => {
      if (!isDown) return;

      const walk = (e.clientX - startX) * 1.35;
      certificateTrack.scrollLeft = startScroll - walk;
    });

    const stopDrag = () => {
      isDown = false;
      certificateTrack.classList.remove("dragging");
    };

    certificateTrack.addEventListener("pointerup", stopDrag);
    certificateTrack.addEventListener("pointercancel", stopDrag);
    certificateTrack.addEventListener("pointerleave", stopDrag);
  }

  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();

      const ripple = document.createElement("span");
      ripple.className = "btn-ripple";
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;

      btn.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 750);
    });
  });
})();

(() => {
  const body = document.body;

  const dot = document.createElement("span");
  const ring = document.createElement("span");

  dot.className = "cursor-dot";
  ring.className = "cursor-ring";

  body.appendChild(dot);
  body.appendChild(ring);

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;

    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  });

  function cursorLoop(){
    rx += (mx - rx) * .14;
    ry += (my - ry) * .14;

    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;

    requestAnimationFrame(cursorLoop);
  }

  cursorLoop();

  const interactiveItems = document.querySelectorAll(`
    a,
    button,
    .btn,
    .nav-link,
    .logo,
    .tilt-card,
    .portfolio-card,
    .certificate-card,
    .stat-card,
    .soft-skill-card,
    .skill-item,
    .timeline-content,
    .social-icon,
    input,
    textarea
  `);

  interactiveItems.forEach((item) => {
    item.classList.add("hover-lift");

    item.addEventListener("mouseenter", () => {
      ring.classList.add("cursor-hover");
    });

    item.addEventListener("mouseleave", () => {
      ring.classList.remove("cursor-hover");
    });
  });

  document.querySelectorAll(".btn, .nav-link, .portfolio-link, .social-icon").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      el.style.transform = `translate(${x * .16}px, ${y * .16}px) scale(1.04)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });

  document.querySelectorAll(".section-shell").forEach((section) => {
    section.addEventListener("click", (e) => {
      const rect = section.getBoundingClientRect();

      const pulse = document.createElement("span");
      pulse.className = "section-pulse";
      pulse.style.setProperty("--pulse-x", `${e.clientX - rect.left}px`);
      pulse.style.setProperty("--pulse-y", `${e.clientY - rect.top}px`);

      section.appendChild(pulse);

      setTimeout(() => pulse.remove(), 800);
    });
  });

  document.querySelectorAll(".skill-item").forEach((skill) => {
    skill.addEventListener("mouseenter", () => {
      const fill = skill.querySelector(".progress-fill");
      const value = skill.dataset.skill || 80;

      if (fill) {
        fill.style.width = "0%";

        setTimeout(() => {
          fill.style.width = `${value}%`;
        }, 80);
      }
    });
  });

  document.querySelectorAll(".timeline-content").forEach((item) => {
    item.addEventListener("mousemove", (e) => {
      const rect = item.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      item.style.background = `
        radial-gradient(circle at ${x}% ${y}%, rgba(0,240,255,.13), rgba(255,255,255,.03) 35%)
      `;
    });

    item.addEventListener("mouseleave", () => {
      item.style.background = "";
    });
  });

  document.querySelectorAll(".certificate-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = ((x / rect.width) - .5) * 18;
      const rotateX = ((y / rect.height) - .5) * -18;

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-18px)
        scale(1.04)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
})();

const premium3DItems = document.querySelectorAll(`
  .portfolio-card,
  .certificate-card,
  .stat-card,
  .soft-skill-card,
  .timeline-content,
  .profile-holo-card
`);

premium3DItems.forEach((item) => {
  item.classList.add("scene-3d");

  const glow = document.createElement("span");
  glow.className = "orbit-glow";
  item.appendChild(glow);

  const children = item.querySelectorAll(`
    h3, h4, p, img, i, .project-chip,
    .portfolio-link, .stat-number, .stat-label,
    .profile-panel
  `);

  children.forEach((child, index) => {
    child.classList.add("depth-layer");
    child.style.setProperty("--z", `${24 + index * 5}px`);
  });

  let raf = null;

  item.addEventListener("mousemove", (e) => {
    if (raf) return;

    raf = requestAnimationFrame(() => {
      const rect = item.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;

      const rotateX = py * -14;
      const rotateY = px * 14;

      item.style.setProperty("--x", `${x}px`);
      item.style.setProperty("--y", `${y}px`);

      item.style.transform = `
        perspective(1400px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translate3d(${px * 14}px, ${py * 14}px, 42px)
        scale(1.035)
      `;

      children.forEach((child, index) => {
        const depth = 18 + index * 4;

        child.style.transform = `
          translate3d(${px * depth}px, ${py * depth}px, ${depth}px)
        `;
      });

      item.classList.add("is-3d-hover");

      raf = null;
    });
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
    item.classList.remove("is-3d-hover");

    children.forEach((child) => {
      child.style.transform = "";
    });
  });
});

const profile3D = document.querySelector(".profile-holo-card");
if (profile3D) {
  profile3D.classList.add("float-orbit");
}

document
  .querySelectorAll(`
    .portfolio-card,
    .certificate-card,
    .stat-card,
    .soft-skill-card,
    .timeline-item,
    .about-info,
    .skills-column
  `)
  .forEach((el) => {
    el.classList.add("reveal-3d-premium");
  });

const premiumRevealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll(".reveal-3d-premium").forEach((el) => {
  premiumRevealObserver.observe(el);
});

const certificateCards = document.querySelectorAll(".certificate-card");

const certificateFixObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if(entry.isIntersecting){

        entry.target.classList.add("active");

      }

    });

  },
  {
    threshold:0.12
  }
);

certificateCards.forEach((card, index) => {

  card.style.transitionDelay = `${index * 120}ms`;

  certificateFixObserver.observe(card);

});
