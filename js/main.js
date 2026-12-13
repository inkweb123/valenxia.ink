(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (p) => fetch(p, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));

  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.2 1.2 0 1 0 0 2.3 1.2 1.2 0 0 0 0-2.3z"/></svg>',
    messenger: '<svg viewBox="0 0 24 24"><path d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.1 7.1v3.3l3.1-1.7c1.2.3 2.4.5 3.8.5 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z"/></svg>',
    viber: '<svg viewBox="0 0 24 24"><path d="M11.4 2C7.3 2.1 3.2 3.4 3 9.6c-.1 3.2.3 6.3 3 7.8v3.3c0 .5.6.8 1 .4l2.3-2.5c4.7.4 8.9-.8 10-5.6 1-4.6.1-8.5-2.9-10-1.4-.7-3.3-1-5-1zm.5 3.2c2.6.1 4.6 2 4.7 4.7a.5.5 0 0 1-1 0c-.1-2.1-1.6-3.6-3.7-3.7a.5.5 0 0 1 0-1zm-3.6.6c.3 0 .6.1.8.4l1 1.4c.3.4.2.9-.1 1.2l-.6.5c-.2.2-.2.5-.1.8.6 1.4 1.7 2.5 3.1 3.1.3.1.6.1.8-.1l.5-.6c.3-.4.8-.4 1.2-.1l1.4 1c.4.3.5.9.2 1.3l-.4.6c-.5.7-1.4 1-2.2.7-3-1.2-5.3-3.5-6.5-6.5-.3-.8 0-1.7.7-2.2l.6-.4c.2-.1.4-.2.6-.1zm3.8.9c1.4.1 2.3 1 2.4 2.4a.5.5 0 0 1-1 0c0-.9-.6-1.4-1.4-1.4a.5.5 0 0 1 0-1z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 .9c.3.1.4.2.5.3.1.2.1.7-.1 1.2z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10 3.5 10 6v2H8v3h2v11h4V11h2.7l.3-3h-3z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
  };

  Promise.all([load("/content/site.json"), load("/content/gallery.json"), load("/content/flash.json")]).then(([site, gallery, flash]) => {
    renderSite(site);
    renderGallery(gallery, site);
    renderFlash(flash);
    setupForm(site, gallery);
    setupReveal();
  });

  /* ---------- site info ---------- */
  function renderSite(s) {
    $$("[data-bind]").forEach((el) => { const v = s[el.dataset.bind]; if (v) el.textContent = v; });
    $$("[data-href]").forEach((el) => { const v = s[el.dataset.href]; if (v) el.href = v; else el.removeAttribute("href"); });
    if (s.name && s.artist) document.title = `${s.name} | Realism Tattoos by ${s.artist}`;
    $("#year").textContent = new Date().getFullYear();

    const st = $("#bookingStatus");
    if (s.bookingsOpen === false) { st.textContent = "Books are closed for now"; st.classList.add("closed"); }
    else st.textContent = s.bookingNote || "Books are open";

    const photo = $("#aboutPhoto");
    if (s.artistPhoto) photo.style.backgroundImage = `url("${s.artistPhoto}")`;
    else photo.textContent = (s.artist || "V").trim().charAt(0);

    $("#priceList").innerHTML = (s.pricing || []).map((p) => `<li><span>${esc(p.item)}</span><b>${esc(p.price)}</b></li>`).join("");
    $("#careList").innerHTML = (s.aftercare || []).map((a) => `<li>${esc(a)}</li>`).join("");
    $("#faqList").innerHTML = (s.faq || []).map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
    $("#hours").innerHTML = (s.hours || []).map((h) => `<tr><td>${esc(h.days)}</td><td>${esc(h.time)}</td></tr>`).join("");

    const map = $("#map");
    if (s.mapEmbed) map.innerHTML = `<iframe src="${esc(s.mapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Studio location"></iframe>`;
    else map.innerHTML = `<div><p>Add your Google Maps embed link in the editor to show a map here.</p><a class="btn btn-ghost btn-small" href="${esc(s.mapLink || "#")}" target="_blank" rel="noopener">Open in Google Maps</a></div>`;

    const links = [];
    if (s.messenger && s.messenger !== "https://m.me/") links.push(["messenger", s.messenger, "Messenger"]);
    if (s.viber) links.push(["viber", "viber://chat?number=%2B" + s.viber.replace(/\D/g, ""), "Viber"]);
    if (s.whatsapp) links.push(["whatsapp", "https://wa.me/" + s.whatsapp.replace(/\D/g, ""), "WhatsApp"]);
    if (s.instagram) links.push(["instagram", s.instagram, "Instagram"]);
    $("#chatDock").innerHTML = links.slice(0, 3).map(([k, h, l]) => `<a href="${esc(h)}" target="_blank" rel="noopener" aria-label="Message on ${l}" title="${l}">${ICONS[k]}</a>`).join("");

    const c = [];
    if (s.phone) c.push(["phone", "tel:" + s.phone.replace(/\s/g, ""), s.phone]);
    if (s.instagram) c.push(["instagram", s.instagram, "Instagram"]);
    if (s.facebook && s.facebook !== "https://facebook.com/") c.push(["facebook", s.facebook, "Facebook"]);
    if (s.messenger && s.messenger !== "https://m.me/") c.push(["messenger", s.messenger, "Messenger"]);
    $("#contacts").innerHTML = c.map(([k, h, l]) => `<a class="btn btn-ghost btn-small" href="${esc(h)}" target="_blank" rel="noopener">${l}</a>`).join("");

    // Search engine info (helps Google show your studio)
    const ld = { "@context": "https://schema.org", "@type": "TattooParlor", name: s.name, founder: s.artist, description: s.tagline, address: s.address, telephone: s.phone, email: s.email, url: location.origin, sameAs: [s.instagram, s.facebook].filter(Boolean) };
    const tag = document.createElement("script"); tag.type = "application/ld+json"; tag.textContent = JSON.stringify(ld); document.head.appendChild(tag);
  }

  /* ---------- gallery + lightbox ---------- */
  let shown = [], idx = 0, view = "fresh";
  function renderGallery(g) {
    const items = g.items || [];
    const feat = items.find((i) => i.featured) || items[0];
    if (feat) $("#heroBg").style.backgroundImage = `url("${feat.image}")`;
    const styles = ["All", ...(g.styles || []).filter((s) => items.some((i) => i.style === s))];
    $("#filters").innerHTML = styles.map((s, i) => `<button class="chip${i ? "" : " active"}" role="tab" data-style="${esc(s)}">${esc(s)}</button>`).join("");
    const draw = (style) => {
      shown = style === "All" ? items : items.filter((i) => i.style === style);
      $("#gallery").innerHTML = shown.length ? shown.map((it, i) => `
        <button class="tile${it.featured && style === "All" ? " featured" : ""}" data-i="${i}" aria-label="View ${esc(it.title)}">
          <img src="${esc(it.image)}" alt="${esc(it.title)}, ${esc(it.style)} tattoo on ${esc(it.placement)}" loading="lazy">
          ${it.healed ? '<span class="badge">Healed</span>' : ""}
          <span class="cap"><strong>${esc(it.title)}</strong>${esc(it.style)} · ${esc(it.placement)}</span>
        </button>`).join("") : '<p class="empty">No pieces in this style yet.</p>';
    };
    draw("All");
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip").forEach((c) => c.classList.toggle("active", c === b));
      draw(b.dataset.style);
    });
    $("#gallery").addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) openLb(+t.dataset.i); });

    const lb = $("#lightbox");
    const show = () => {
      const it = shown[idx]; if (!it) return;
      const healed = view === "healed" && it.healed;
      $("#lbImg").src = healed ? it.healed : it.image;
      $("#lbImg").alt = it.title;
      $("#lbTitle").textContent = it.title;
      $("#lbMeta").textContent = `${it.style} · ${it.placement}`;
      $("#lbToggle").hidden = !it.healed;
      $$("#lbToggle button").forEach((b) => b.classList.toggle("active", b.dataset.v === (healed ? "healed" : "fresh")));
    };
    function openLb(i) { idx = i; view = "fresh"; show(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus(); }
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
    const step = (d) => { idx = (idx + d + shown.length) % shown.length; view = "fresh"; show(); };
    $(".lb-close").onclick = close;
    $(".lb-prev").onclick = () => step(-1);
    $(".lb-next").onclick = () => step(1);
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    $("#lbToggle").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { view = b.dataset.v; show(); } });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
  }

  /* ---------- flash ---------- */
  function renderFlash(f) {
    const items = f.items || [];
    const sec = $("#flash");
    if (!items.length) { sec.hidden = true; $$('a[href="#flash"]').forEach((a) => (a.hidden = true)); return; }
    $("#flashGrid").innerHTML = items.map((it) => {
      const claimed = String(it.status).toLowerCase() === "claimed";
      return `<article class="flash${claimed ? " claimed" : ""}">
        <div class="img"><img src="${esc(it.image)}" alt="${esc(it.title)} flash design" loading="lazy"><span class="tag">${claimed ? "Claimed" : "Available"}</span></div>
        <div class="body"><div><h3>${esc(it.title)}</h3><span class="meta">${esc(it.size)}</span></div><span class="price">${esc(it.price)}</span></div>
        ${claimed ? "" : `<button class="claim" data-flash="${esc(it.title)}">Claim this design →</button>`}
      </article>`;
    }).join("");
    $("#flashGrid").addEventListener("click", (e) => {
      const b = e.target.closest(".claim"); if (!b) return;
      const idea = $('[name="idea"]');
      idea.value = `I'd like to claim the flash design "${b.dataset.flash}".\n` + idea.value;
      $("#book").scrollIntoView(); setTimeout(() => $('[name="name"]').focus({ preventScroll: true }), 500);
    });
  }

  /* ---------- booking form ---------- */
  function setupForm(s, g) {
    const sel = $("#styleSelect");
    sel.innerHTML = [...(g.styles || []), "Not sure yet"].map((x) => `<option>${esc(x)}</option>`).join("");
    const form = $("#bookingForm"), msg = $("#formMsg");
    if (s.bookingsOpen === false) {
      form.querySelector("button[type=submit]").textContent = "Join the waitlist";
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.className = "form-msg"; msg.textContent = "";
      let bad = null;
      $$("[required]", form).forEach((el) => {
        const ok = el.type === "checkbox" ? el.checked : el.type === "email" ? /^\S+@\S+\.\S+$/.test(el.value) : el.value.trim();
        el.classList.toggle("invalid", !ok); if (!ok && !bad) bad = el;
      });
      if (bad) { msg.className = "form-msg err"; msg.textContent = bad.type === "checkbox" ? "Please confirm you're 18 or older." : "Please fill in the highlighted fields."; bad.focus(); return; }
      if (form._gotcha.value) return;

      const data = Object.fromEntries(new FormData(form));
      delete data._gotcha; data.adult = "Yes";
      const btn = form.querySelector("button[type=submit]"); btn.disabled = true;

      if (s.formEndpoint) {
        try {
          const r = await fetch(s.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...data, _subject: `Booking request from ${data.name}` }) });
          if (!r.ok) throw 0;
          form.reset();
          msg.className = "form-msg ok";
          msg.textContent = "Request sent! Now message your reference photos on Instagram or Messenger. I'll reply within 48 hours.";
        } catch {
          msg.className = "form-msg err"; msg.textContent = "Something went wrong. Please message me on Instagram or Messenger instead.";
        }
      } else {
        // No form service set up yet: open the visitor's email app with everything filled in.
        const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
        location.href = `mailto:${s.email || ""}?subject=${encodeURIComponent("Booking request from " + data.name)}&body=${encodeURIComponent(body)}`;
        msg.className = "form-msg ok"; msg.textContent = "Your email app should open with your request filled in. Just press send.";
      }
      btn.disabled = false;
    });

    $("#printAftercare").addEventListener("click", () => {
      document.body.classList.add("print-care"); window.print();
      setTimeout(() => document.body.classList.remove("print-care"), 500);
    });
  }

  /* ---------- nav + reveal ---------- */
  const nav = $(".nav"), tog = $(".nav-toggle");
  tog.addEventListener("click", () => { const o = nav.classList.toggle("open"); tog.setAttribute("aria-expanded", o); });
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); tog.setAttribute("aria-expanded", false); }));

  function setupReveal() {
    const els = $$(".section-head, .grid, .about > *, .flash-grid, .pricing > *, .form, .care-list, .faq, .visit > *");
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
})();
