/**
 * ============================================================================
 * SEMINOLE HISTORICAL & ARCHIVAL ENCYCLOPEDIA — DYNAMIC ENGINE (script.js)
 * Features:
 *  1. 60fps Hardware-Accelerated 3D Tilt & Neon Glare Physics
 *  2. Synchronized 1763–1775 British East Florida Map & Treaty Timeline
 *  3. Wikipedia-Style Scrollspy & Collapsible Table of Contents
 *  4. Real-Time Section & Florida Public Monuments Table Filter (Shortcut: /)
 *  5. Interactive Archival Image Lightbox (1852–1910 Florida Memory & Smithsonian)
 * ============================================================================
 */

const SeminoleArchiveApp = (() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. HISTORICAL DATA: 1763–1775 BRITISH EAST FLORIDA MAP & TREATY RECORDS
     ------------------------------------------------------------------------ */
  const TREATY_MILESTONES = [
    {
      index: 0,
      year: "July 1763",
      location: "St. Augustine (British East Florida)",
      termRecorded: "Semiolilies",
      caption:
        "<strong>July 1763 — St. Augustine:</strong> Following the Treaty of Paris transferring Florida from Spain to Great Britain, British officials arriving in St. Augustine first recorded the Muskogean term <em>simano-li</em> (from Spanish <em>cimarrón</em>) in English plural form as <strong>“Semiolilies”</strong>."
    },
    {
      index: 1,
      year: "November 15–19, 1765",
      location: "Fort Picolata (St. Johns River)",
      termRecorded: "1765 Treaty of Picolata",
      caption:
        "<strong>November 15–19, 1765 — Fort Picolata:</strong> East Florida Governor James Grant and Southern Indian Superintendent John Stuart convened ~50 Creek and Seminole headmen 18 miles west of St. Augustine on the St. Johns River, establishing the 1765 Picolata boundary line while preserving interior Seminole autonomy."
    },
    {
      index: 2,
      year: "November 21–23, 1767",
      location: "Fort Picolata",
      termRecorded: "Second Congress of Picolata",
      caption:
        "<strong>November 21–23, 1767 — Fort Picolata:</strong> British administrators and Florida Seminole leaders reconvened at Fort Picolata to ratify survey markers along the St. Johns River and formalize trade regulations between St. Augustine merchants and Alachua towns."
    },
    {
      index: 3,
      year: "1774–1775",
      location: "St. Augustine, Picolata, Cuscowilla & Talahasochte",
      termRecorded: "Siminole",
      caption:
        "<strong>1774–1775 — Cuscowilla &amp; Talahasochte:</strong> Traveling from St. Augustine through Fort Picolata to Chief Ahaya's capital at Cuscowilla (Alachua Savanna) and Talahasochte on the Suwannee River, naturalist William Bartram and Superintendent John Stuart standardized the spelling <strong>“Siminole”</strong>."
    }
  ];

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    tiltEnabled: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    activeTreatyIndex: 0,
    searchQuery: ""
  };

  /* ------------------------------------------------------------------------
     3. 3D PERSPECTIVE TILT & DYNAMIC SPECULAR SHEEN ENGINE
     ------------------------------------------------------------------------ */
  function init3DTiltEngine() {
    const toggleBtn = document.getElementById("toggle3D");
    const tiltCards = document.querySelectorAll(".tilt-card");

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(state.tiltEnabled));
      toggleBtn.textContent = state.tiltEnabled ? "3D GRAPHICS: ON" : "3D GRAPHICS: OFF";

      toggleBtn.addEventListener("click", () => {
        state.tiltEnabled = !state.tiltEnabled;
        toggleBtn.setAttribute("aria-pressed", String(state.tiltEnabled));
        toggleBtn.textContent = state.tiltEnabled ? "3D GRAPHICS: ON" : "3D GRAPHICS: OFF";

        if (!state.tiltEnabled) {
          tiltCards.forEach((card) => {
            card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
          });
        }
      });
    }

    tiltCards.forEach((card) => {
      let rafId = null;

      card.addEventListener("mousemove", (e) => {
        if (!state.tiltEnabled) return;
        if (rafId) cancelAnimationFrame(rafId);

        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width;
          const relY = (e.clientY - rect.top) / rect.height;

          const rotateX = (0.5 - relY) * 8; // Max ±4 deg
          const rotateY = (relX - 0.5) * 8; // Max ±4 deg

          card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;
        });
      });

      card.addEventListener("mouseleave", () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. 1763–1775 BRITISH EAST FLORIDA MAP & TREATY TIMELINE CONTROLLER
     ------------------------------------------------------------------------ */
  function selectTreatyStep(index) {
    const safeIndex = Math.max(0, Math.min(TREATY_MILESTONES.length - 1, Number(index) || 0));
    state.activeTreatyIndex = safeIndex;

    const steps = document.querySelectorAll(".treaty-step");
    steps.forEach((el, idx) => {
      const isSelected = idx === safeIndex;
      el.classList.toggle("active", isSelected);
      el.setAttribute("aria-selected", String(isSelected));
    });

    const mapNodes = document.querySelectorAll(".map-node");
    mapNodes.forEach((node, idx) => {
      const circle = node.querySelector("circle");
      if (!circle) return;
      if (idx === safeIndex) {
        circle.setAttribute("r", "9.5");
        circle.style.filter = "drop-shadow(0 0 10px #ffd60a)";
      } else {
        circle.setAttribute("r", "6.5");
        circle.style.filter = "none";
      }
    });

    const captionEl = document.getElementById("mapFocusCaption");
    if (captionEl && TREATY_MILESTONES[safeIndex]) {
      captionEl.innerHTML = TREATY_MILESTONES[safeIndex].caption;
    }
  }

  function initMapAndTimeline() {
    const steps = document.querySelectorAll(".treaty-step");
    const mapNodes = document.querySelectorAll(".map-node");

    steps.forEach((step, idx) => {
      step.setAttribute("tabindex", "0");
      step.setAttribute("role", "button");
      step.addEventListener("click", () => selectTreatyStep(idx));
      step.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTreatyStep(idx);
        } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = (idx + 1) % steps.length;
          selectTreatyStep(next);
          steps[next].focus();
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (idx - 1 + steps.length) % steps.length;
          selectTreatyStep(prev);
          steps[prev].focus();
        }
      });
    });

    mapNodes.forEach((node, idx) => {
      node.setAttribute("tabindex", "0");
      node.setAttribute("role", "button");
      node.addEventListener("click", () => selectTreatyStep(idx));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTreatyStep(idx);
        }
      });
    });

    if (steps.length > 0) {
      selectTreatyStep(0);
    }
  }

  /* ------------------------------------------------------------------------
     5. WIKIPEDIA TABLE OF CONTENTS (COLLAPSIBLE + SCROLLSPY)
     ------------------------------------------------------------------------ */
  function initTableOfContents() {
    const tocToggleBtn = document.getElementById("tocToggleBtn");
    const tocNav = document.getElementById("tocNav");

    if (tocToggleBtn && tocNav) {
      tocToggleBtn.addEventListener("click", () => {
        const isHidden = tocNav.style.display === "none";
        tocNav.style.display = isHidden ? "block" : "none";
        tocToggleBtn.textContent = isHidden ? "hide" : "show";
        tocToggleBtn.setAttribute("aria-expanded", String(isHidden));
      });
    }

    document.querySelectorAll(".caret").forEach((caret) => {
      caret.setAttribute("role", "button");
      caret.setAttribute("tabindex", "0");
      const toggleSub = () => {
        const targetId = caret.getAttribute("data-target");
        const subList = document.getElementById(targetId);
        if (!subList) return;
        const isClosed = subList.style.display === "none";
        subList.style.display = isClosed ? "block" : "none";
        caret.textContent = isClosed ? "⌄" : "›";
      };
      caret.addEventListener("click", toggleSub);
      caret.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSub();
        }
      });
    });

    // Scrollspy Highlighting
    const sections = Array.from(document.querySelectorAll("main.wiki-article section[id]"));
    const tocLinks = Array.from(document.querySelectorAll("#tocNav a[href^='#']"));

    if (sections.length && tocLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            tocLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${id}`;
