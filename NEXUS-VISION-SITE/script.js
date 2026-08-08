const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const menuBtn = document.getElementById("menuBtn");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

  progress.style.width = `${percentage}%`;
  nav.classList.toggle("scrolled", scrollTop > 20);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

menuBtn?.addEventListener("click", () => {
  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!expanded));

  if (!expanded) {
    const navLinks = document.querySelector(".nav-links");
    navLinks.style.display = "flex";
    navLinks.style.position = "absolute";
    navLinks.style.top = "64px";
    navLinks.style.left = "0";
    navLinks.style.right = "0";
    navLinks.style.margin = "0";
    navLinks.style.padding = "22px";
    navLinks.style.flexDirection = "column";
    navLinks.style.gap = "18px";
    navLinks.style.background = "rgba(5,5,5,.94)";
    navLinks.style.borderBottom = "1px solid rgba(255,255,255,.13)";
  } else {
    document.querySelector(".nav-links").removeAttribute("style");
  }
});

const video = document.querySelector(".product-video");
const videoArea = document.querySelector(".hero-product");

if (video && videoArea) {
  // The animation is intentionally paused until the cursor enters the product area.
  video.pause();

  videoArea.addEventListener("mouseenter", () => {
    // If the previous hover finished the animation, start the next hover from frame 0.
    if (video.ended) {
      video.currentTime = 0;
    }

    video.play().catch(() => {
      // Playback can fail in a browser if media permissions prevent it.
    });
  });

  videoArea.addEventListener("mouseleave", () => {
    // Preserve the exact frame where the cursor left.
    video.pause();
  });
}
