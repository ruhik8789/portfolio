/**
 * Main application bootstrap — skills UI, profile image, footer year.
 */
(function initMain() {
  document.getElementById("year").textContent = String(new Date().getFullYear());

  // Profile image uses the src already set in index.html (assets/images/r.jpg).
  // Do not overwrite src here — a missing fallback path would fail and hide the photo.
  const profileImg = document.getElementById("profile-image");
  const placeholder = document.getElementById("profile-placeholder");

  if (profileImg && placeholder) {
    profileImg.addEventListener("error", () => {
      profileImg.hidden = true;
      placeholder.hidden = false;
    });
  }

  // Skill tabs
  const tabs = document.querySelectorAll(".skills__tab");
  const panels = document.querySelectorAll(".skills__panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const panelId = tab.getAttribute("aria-controls");
      tabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle("is-active", selected);
        t.setAttribute("aria-selected", String(selected));
      });
      panels.forEach((panel) => {
        const active = panel.id === panelId;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
        if (active) animateSkillBars(panel);
      });
    });
  });

  // Skill progress — tiers reflect resume emphasis (not exam scores)
  const skillTiers = [
    { name: "Angular", tier: "Primary stack", level: 95 },
    { name: "TypeScript", tier: "Proficient", level: 90 },
    { name: "React.js", tier: "Proficient", level: 85 },
    { name: "Jest & Playwright", tier: "Proficient", level: 88 },
  ];

  const barsRoot = document.getElementById("skill-bars-frontend");
  if (barsRoot) {
    skillTiers.forEach(({ name, tier, level }) => {
      const bar = document.createElement("div");
      bar.className = "skill-bar";
      bar.innerHTML = `
        <div class="skill-bar__header">
          <span class="skill-bar__label">${name}</span>
          <span class="skill-bar__tier">${tier}</span>
        </div>
        <div class="skill-bar__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}" aria-label="${name}: ${tier}">
          <div class="skill-bar__fill" style="--skill-level: ${level}%"></div>
        </div>
      `;
      barsRoot.appendChild(bar);
    });
    animateSkillBars(document.getElementById("panel-frontend"));
  }

  function animateSkillBars(panel) {
    if (!panel) return;
    panel.querySelectorAll(".skill-bar").forEach((bar) => {
      requestAnimationFrame(() => bar.classList.add("is-animated"));
    });
  }

  // Filter tools/skills chips
  const search = document.getElementById("skills-search");
  const chips = document.querySelectorAll("#all-skills-chips li");
  if (search && chips.length) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      chips.forEach((chip) => {
        const match = chip.textContent.toLowerCase().includes(q);
        chip.classList.toggle("is-hidden", !match);
      });
    });
  }
})();