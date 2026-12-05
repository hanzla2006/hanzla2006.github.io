(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const toast = document.getElementById("toast");

  // Restore saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Mobile nav drawer
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Project domain filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectItems.forEach((item) => {
        const match = target === "all" || item.dataset.category === target;
        item.classList.toggle("hidden", !match);
      });
    });
  });

  // BibTeX entries
  const bibtexMap = {
    sede2025: `@inproceedings{jha2025adversarial,
  author    = {Jha, P. and Hamid, H. and Olukola, O. and Dahal, S. and Rahimi, N.},
  title     = {Adversarial Machine Learning for Robust Password Strength Estimation},
  booktitle = {Proceedings of the International Conference on Software Engineering, Databases and Expert Systems (SEDE)},
  publisher = {Springer},
  year      = {2025},
  doi       = {10.1007/978-3-032-08649-5_18}
}`,
    arxiv2026: `@article{hamid2026social,
  author  = {Hamid, H. and Jha, P. and Rahimi, N.},
  title   = {Social Engineering Attack Detection in Corporate Communications},
  journal = {arXiv preprint arXiv:2611.14897},
  year    = {2026},
  url     = {https://arxiv.org/abs/2611.14897}
}`
  };

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  document.querySelectorAll(".copy-bib-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.bib;
      if (bibtexMap[key]) {
        copyText(bibtexMap[key], "BibTeX citation copied to clipboard.");
      }
    });
  });

  document.getElementById("copy-email-btn")?.addEventListener("click", () => {
    copyText("Hanzla.Hamid@usm.edu", "Email copied: Hanzla.Hamid@usm.edu");
  });

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
