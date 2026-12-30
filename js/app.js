/* =====================================================================
   PORTFOLIO APP LOGIC — MUHAMMAD ARKAN AL MUTAWALLY
   Merender isi website dari js/data.js dan menangani interaksi UI.
   ===================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return "";
    if (/^(https?:|mailto:)/i.test(trimmed)) return trimmed;
    if (/^(\.\/|assets\/)/i.test(trimmed)) return trimmed;
    return "";
  }

  // ===== Toast =====
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  // ===== Theme Toggle (Default: Light / Abu Muda + Lilac) =====
  function initTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem("arkan_theme_v2");
    const initial = saved === "dark" || saved === "light" ? saved : "light";
    root.setAttribute("data-theme", initial);

    $("#theme-toggle")?.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("arkan_theme_v2", next);
      showToast(next === "light" ? "Mode terang aktif" : "Mode gelap aktif");
    });
  }

  // ===== Navbar & Scroll Spy =====
  function initNavbar() {
    const navbar = $("#navbar");
    const menuToggle = $("#menu-toggle");
    const navLinks = $("#nav-links");
    const links = $$(".nav-link", navLinks);

    const onScroll = () => navbar?.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    menuToggle?.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks?.classList.toggle("open", !expanded);
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle?.setAttribute("aria-expanded", "false");
        navLinks?.classList.remove("open");
      });
    });

    document.addEventListener("click", (e) => {
      if (
        navLinks?.classList.contains("open") &&
        !navLinks.contains(e.target) &&
        !menuToggle?.contains(e.target)
      ) {
        menuToggle?.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      }
    });

    const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
          });
        },
        { rootMargin: "-42% 0px -50% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function getContactEntries() {
    const c = data.contacts || {};
    const list = [];
    if (c.email && c.email.trim()) {
      list.push({
        label: "Email",
        display: c.email.trim(),
        raw: c.email.trim(),
        href: `mailto:${c.email.trim()}`,
        isEmail: true
      });
    }
    const socialDefs = [
      ["github", "GitHub"],
      ["dicoding", "Dicoding"],
      ["linkedin", "LinkedIn"],
      ["instagram", "Instagram"],
      ["tiktok", "TikTok"]
    ];
    socialDefs.forEach(([key, label]) => {
      const url = safeUrl(c[key]);
      if (url) {
        const cleanDisplay = url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
        list.push({ label, display: cleanDisplay, href: url, isEmail: false });
      }
    });
    return list;
  }

  // ===== Profile & Photo Loader =====
  function renderProfile() {
    const p = data.profile;
    const brandName = $("#nav-brand-name");
    if (brandName) brandName.innerHTML = `${esc(p.brandName)}<span class="brand-dot">.</span>`;

    const heroName = $("#hero-name");
    if (heroName) {
      heroName.innerHTML = `${esc(p.firstLineName)}<br /><span class="name-highlight">${esc(p.highlightName)}</span>`;
    }

    const textMap = {
      "#hero-major": p.majorFull,
      "#hero-tagline": p.tagline,
      "#about-bio": p.bio,
      "#fact-name": p.fullName,
      "#fact-major": p.majorFull,
      "#fact-family": p.familyInfo,
      "#fact-focus": p.focus,
      "#fact-status": p.status,
      "#footer-name": p.fullName
    };
    Object.entries(textMap).forEach(([sel, val]) => {
      const el = $(sel);
      if (el) el.textContent = val;
    });

    const yearEl = $("#current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Strip ringkasan bawah hero
    const strip = $("#hero-strip");
    if (strip) {
      strip.innerHTML = `
        <div class="strip-item">
          <small>Jurusan</small>
          <strong>${esc(p.majorShort)} — Software &amp; Game</strong>
        </div>
        <div class="strip-item">
          <small>Latar Belakang</small>
          <strong>${esc(p.familyInfo)}</strong>
        </div>
        <div class="strip-item">
          <small>Sertifikasi</small>
          <strong>Dicoding Indonesia</strong>
        </div>
        <div class="strip-item">
          <small>Sekolah</small>
          <strong>SMK Negeri 1 Purwokerto</strong>
        </div>
      `;
    }

    // Muat foto profil otomatis dari beberapa ekstensi
    const card = $("#portrait-card");
    const img = $("#profile-photo");
    if (card && img) {
      const candidates = Array.from(new Set([p.photo, ...(p.photoCandidates || [])].filter(Boolean)));
      let idx = 0;
      const tryNext = () => {
        if (idx >= candidates.length) {
          card.classList.remove("has-photo");
          return;
        }
        const candidate = safeUrl(candidates[idx++]);
        if (!candidate) {
          tryNext();
          return;
        }
        const tester = new Image();
        tester.onload = () => {
          img.src = candidate;
          card.classList.add("has-photo");
        };
        tester.onerror = tryNext;
        tester.src = candidate;
      };
      tryNext();
    }

    // Social links sederhana di Hero
    const socialsEl = $("#hero-socials");
    if (socialsEl) {
      const entries = getContactEntries();
      if (!entries.length) {
        socialsEl.innerHTML = `<span class="social-note">Tautan GitHub, Dicoding, atau Email bisa ditambahkan lewat <code>js/data.js</code>.</span>`;
      } else {
        socialsEl.innerHTML = entries
          .map((item) => {
            const attrs = item.isEmail
              ? `href="mailto:${esc(item.raw)}"`
              : `href="${esc(item.href)}" target="_blank" rel="noopener noreferrer"`;
            return `<a class="social-link" ${attrs}>${esc(item.label)} &nearr;</a>`;
          })
          .join("");
      }
    }
  }

  // ===== Metrics =====
  function renderMetrics() {
    const grid = $("#stats-grid");
    if (!grid) return;

    const realProjects = data.projects.filter((p) => !p.isTemplate).length;
    const realCerts = data.certificates.filter((c) => !c.isTemplate).length;

    grid.innerHTML = `
      <div>
        <div class="metric-num accent">${realProjects > 0 ? realProjects : data.projects.length}</div>
        <div class="metric-label">${realProjects > 0 ? "Project aktif" : "Slot project siap diisi"}</div>
      </div>
      <div>
        <div class="metric-num">${realCerts > 0 ? realCerts : data.certificates.length}</div>
        <div class="metric-label">${realCerts > 0 ? "Sertifikat Dicoding" : "Slot sertifikat siap diisi"}</div>
      </div>
      <div>
        <div class="metric-num">1/5</div>
        <div class="metric-label">Anak pertama dari 5 bersaudara</div>
      </div>
    `;
  }

  // ===== Skills (Ruled Index Rows) =====
  function renderSkills() {
    const grid = $("#skills-grid");
    if (!grid) return;

    grid.innerHTML = data.skills
      .map(
        (group) => `
        <div class="skill-row reveal">
          <div>
            <h3 class="skill-row-title">${esc(group.title)}</h3>
            <p class="skill-row-sub">${esc(group.subtitle)}</p>
          </div>
          <div class="tag-list">
            ${(group.items || []).map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // ===== Projects =====
  let activeCategory = "Semua";

  function getStatusBadge(project) {
    if (project.isTemplate || project.status === "Template") {
      return `<span class="badge badge-template">Contoh</span>`;
    }
    if (project.status === "Proses") {
      return `<span class="badge badge-progress">Proses</span>`;
    }
    return `<span class="badge badge-done">Selesai</span>`;
  }

  function renderProjectsSection() {
    const filtersEl = $("#project-filters");
    const grid = $("#projects-grid");
    if (!filtersEl || !grid) return;

    const categories = ["Semua", ...new Set(data.projects.map((p) => p.category).filter(Boolean))];
    if (!categories.includes(activeCategory)) activeCategory = "Semua";

    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat === activeCategory}"
          class="filter-btn ${cat === activeCategory ? "active" : ""}"
          data-category="${esc(cat)}"
        >${esc(cat)}</button>`
      )
      .join("");

    $$(".filter-btn", filtersEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category || "Semua";
        renderProjectsSection();
      });
    });

    const filtered = data.projects
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => activeCategory === "Semua" || item.category === activeCategory);

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Belum ada project pada kategori <strong>${esc(activeCategory)}</strong>.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(({ item, idx }, pos) => {
        const imgUrl = safeUrl(item.image);
        const featured = pos === 0 && filtered.length >= 2;
        const bg = item.gradient || "linear-gradient(135deg, #eceef3 0%, #dcd4f5 62%, #b8a3f0 100%)";

        return `
        <article
          class="project-card ${featured ? "is-featured" : ""} reveal is-visible"
          tabindex="0"
          role="button"
          data-project-idx="${idx}"
          aria-label="Lihat detail project ${esc(item.title)}"
        >
          <div class="project-thumb" style="background: ${esc(bg)};">
            ${
              imgUrl
                ? `<img src="${esc(imgUrl)}" alt="Preview ${esc(item.title)}" loading="lazy" />`
                : `<span class="thumb-art-label">${esc(item.category)}</span>
                   <span class="thumb-art-title ${item.lightText ? "on-dark" : ""}">${esc(item.title)}</span>`
            }
          </div>

          <div class="project-body">
            <div class="project-meta">
              <span class="project-year">${esc(item.year || "2026")} &middot; ${esc(item.category)}</span>
              ${getStatusBadge(item)}
            </div>

            <h3 class="project-title">${esc(item.title)}</h3>
            <p class="project-desc">${esc(item.summary)}</p>

            <div class="tag-list">
              ${(item.tech || []).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>

            <div class="project-footer">
              <span class="project-open">Buka detail &rarr;</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $$("[data-project-idx]", grid).forEach((card) => {
      const open = () => openProjectModal(Number(card.dataset.projectIdx));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ===== Certificates (Dicoding) =====
  function renderCertificates() {
    const grid = $("#certs-grid");
    if (!grid) return;

    grid.innerHTML = data.certificates
      .map((cert, idx) => {
        const imgUrl = safeUrl(cert.image);
        const verifyUrl = safeUrl(cert.verifyUrl);

        return `
        <article class="cert-card reveal">
          <div class="cert-preview" role="button" tabindex="0" data-cert-idx="${idx}" aria-label="Perbesar sertifikat ${esc(cert.title)}">
            ${
              imgUrl
                ? `<img src="${esc(imgUrl)}" alt="Sertifikat ${esc(cert.title)}" loading="lazy" />`
                : `<div class="cert-sheet">
                    <div class="cert-sheet-top">
                      <span>Dicoding Indonesia</span>
                      <span>Sertifikat</span>
                    </div>
                    <div class="cert-sheet-title">${esc(cert.title)}</div>
                    <div class="cert-sheet-foot">ID: ${esc(cert.credentialId || "-")} &middot; Tambah gambar di assets/sertifikat/</div>
                  </div>`
            }
          </div>

          <div class="cert-body">
            <div class="cert-top-row">
              <span class="cert-issuer">${esc(cert.issuer || "Dicoding Indonesia")}</span>
              ${cert.isTemplate ? `<span class="badge badge-template">Contoh</span>` : `<span class="badge badge-done">Terverifikasi</span>`}
            </div>
            <h3 class="cert-title">${esc(cert.title)}</h3>
            <p class="cert-meta">${esc(cert.date || "")}${cert.credentialId ? ` &middot; ${esc(cert.credentialId)}` : ""}</p>

            <div class="cert-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-cert-idx="${idx}">Lihat Besar</button>
              ${
                verifyUrl
                  ? `<a class="btn btn-primary btn-sm" href="${esc(verifyUrl)}" target="_blank" rel="noopener noreferrer">Verifikasi &nearr;</a>`
                  : ""
              }
            </div>
          </div>
        </article>`;
      })
      .join("");

    $$("[data-cert-idx]", grid).forEach((el) => {
      const open = () => openCertModal(Number(el.dataset.certIdx));
      el.addEventListener("click", open);
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      }
    });
  }

  // ===== Contacts =====
  function renderContacts() {
    const container = $("#contact-actions");
    if (!container) return;

    const entries = getContactEntries();
    if (!entries.length) {
      container.innerHTML = `
        <div class="contact-item" role="button" tabindex="0" id="copy-guide-tip">
          <div>
            <small>Belum Diisi</small>
            <strong>Isi Email, GitHub, Dicoding, atau IG di js/data.js</strong>
          </div>
          <span class="contact-action">Info</span>
        </div>`;
      $("#copy-guide-tip")?.addEventListener("click", () => {
        showToast("Buka js/data.js bagian contacts untuk mengisi kontakmu.");
      });
      return;
    }

    container.innerHTML = entries
      .map((item) => {
        if (item.isEmail) {
          return `
          <div class="contact-item" role="button" tabindex="0" data-copy-email="${esc(item.raw)}">
            <div>
              <small>${esc(item.label)}</small>
              <strong>${esc(item.display)}</strong>
            </div>
            <span class="contact-action">Salin</span>
          </div>`;
        }
        return `
        <a class="contact-item" href="${esc(item.href)}" target="_blank" rel="noopener noreferrer">
          <div>
            <small>${esc(item.label)}</small>
            <strong>${esc(item.display)}</strong>
          </div>
          <span class="contact-action">Buka &nearr;</span>
        </a>`;
      })
      .join("");

    $$("[data-copy-email]", container).forEach((el) => {
      const copy = async () => {
        const email = el.dataset.copyEmail || "";
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Email disalin: ${email}`);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      };
      el.addEventListener("click", copy);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          copy();
        }
      });
    });
  }

  // ===== Modal =====
  const modalBackdrop = $("#modal-backdrop");
  const modalBody = $("#modal-body");
  const modalClose = $("#modal-close");

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function openProjectModal(index) {
    const item = data.projects[index];
    if (!item) return;
    const imgUrl = safeUrl(item.image);
    const demoUrl = safeUrl(item.demoUrl);
    const repoUrl = safeUrl(item.repoUrl);

    openModal(`
      ${imgUrl ? `<div class="modal-media"><img src="${esc(imgUrl)}" alt="Preview ${esc(item.title)}" /></div>` : ""}
      <div class="modal-badges">
        <span class="badge badge-category">${esc(item.category)}</span>
        ${getStatusBadge(item)}
        <span class="badge badge-template">${esc(item.year || "2026")}</span>
      </div>
      <h3 class="modal-title" id="modal-title">${esc(item.title)}</h3>
      <p class="modal-desc">${esc(item.description || item.summary)}</p>
      <div class="tag-list">
        ${(item.tech || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>
      <div class="modal-actions">
        ${demoUrl ? `<a class="btn btn-primary btn-sm" href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer">Buka Demo &nearr;</a>` : ""}
        ${repoUrl ? `<a class="btn btn-secondary btn-sm" href="${esc(repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code &nearr;</a>` : ""}
        ${!demoUrl && !repoUrl ? `<span class="tag">Tambahkan <code>demoUrl</code> / <code>repoUrl</code> di <code>js/data.js</code></span>` : ""}
      </div>
    `);
  }

  function openCertModal(index) {
    const cert = data.certificates[index];
    if (!cert) return;
    const imgUrl = safeUrl(cert.image);
    const verifyUrl = safeUrl(cert.verifyUrl);

    openModal(`
      ${
        imgUrl
          ? `<div class="modal-media"><img src="${esc(imgUrl)}" alt="Sertifikat ${esc(cert.title)}" /></div>`
          : `<div class="modal-media" style="padding:2rem;text-align:center;">
              <p style="margin:0;color:var(--ink-muted);">Belum ada gambar sertifikat. Simpan di <code>assets/sertifikat/</code> lalu isi field <code>image</code> di <code>js/data.js</code>.</p>
            </div>`
      }
      <div class="modal-badges">
        <span class="badge badge-category">${esc(cert.issuer || "Dicoding Indonesia")}</span>
        ${cert.isTemplate ? `<span class="badge badge-template">Contoh</span>` : `<span class="badge badge-done">Terverifikasi</span>`}
      </div>
      <h3 class="modal-title" id="modal-title">${esc(cert.title)}</h3>
      <p class="cert-meta" style="margin-bottom:0.85rem;">${esc(cert.date || "")}${cert.credentialId ? ` &middot; ID: ${esc(cert.credentialId)}` : ""}</p>
      <p class="modal-desc">${esc(cert.description || "")}</p>
      <div class="modal-actions">
        ${
          verifyUrl
            ? `<a class="btn btn-primary btn-sm" href="${esc(verifyUrl)}" target="_blank" rel="noopener noreferrer">Verifikasi di Dicoding &nearr;</a>`
            : `<span class="tag">Tambahkan <code>verifyUrl</code> resmi dari Dicoding di <code>js/data.js</code></span>`
        }
      </div>
    `);
  }

  function initModal() {
    modalClose?.addEventListener("click", closeModal);
    modalBackdrop?.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalBackdrop?.hidden) closeModal();
    });
  }

  // ===== Scroll Reveal =====
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  initTheme();
  initNavbar();
  renderProfile();
  renderMetrics();
  renderSkills();
  renderProjectsSection();
  renderCertificates();
  renderContacts();
  initModal();
  initReveal();

  // ===== Contact Form =====
  const contactForm = $("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cf-name").value.trim();
      const email = $("#cf-email").value.trim();
      const message = $("#cf-message").value.trim();
      const targetEmail = (data.contacts && data.contacts.email) || "muhammadarkan2310@gmail.com";
      const subject = encodeURIComponent(`Pesan Portfolio dari ${name}`);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      showToast("Membuka aplikasi email untuk mengirim pesan...");
      contactForm.reset();
    });
  }

  // ===== Count-Up Animation =====
  $$(".metric-value").forEach((el) => {
    const target = parseInt(el.textContent.trim(), 10);
    if (Number.isNaN(target) || target <= 0) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 20));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = String(target);
        clearInterval(timer);
      } else {
        el.textContent = String(current);
      }
    }, 35);
  });

  // ===== Back to Top =====
  const backToTop = $("#back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 360);
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ===== Copy Portfolio Link =====
  const copyLinkBtn = $("#copy-portfolio-link");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link portfolio berhasil disalin!");
      } catch {
        showToast("Salin link dari address bar browser.");
      }
    });
  }
})();
