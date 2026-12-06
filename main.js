/* NEXORA – single-page site logic */
(function () {
  "use strict";

  /* =====================================================================
     EDIT THESE – your details, content and pictures
     ===================================================================== */

  /* Your logo file, e.g. "images/logo.png". Leave "" to show the letter "N". */
  var LOGO_SRC = "";

  /* Contact details (top bar, contact section, footer, WhatsApp button).
     whatsapp = number with country code, digits only, no + sign. */
  var CONTACT = {
  email: "Info@nexora.co.tz",
  phone: "+255 619 674 871",
  whatsapp: "255679620891",
  location: "Dar es Salaam, Tanzania",
  hours: "Mon – Sat, 8:00 – 18:00"
};

  /* Social links shown in the footer. Only entries with a URL are shown. */
  var SOCIAL = [
    { n: "Facebook",  u: "https://www.facebook.com/emanuel.doue" },
    { n: "Instagram", u: "https://www.instagram.com/duwe.de_son" },
    { n: "LinkedIn",  u: "https://www.linkedin.com/in/emanuel-doue" },
    { n: "TikTok",    u: "https://www.tiktok.com/@doue_the_ceo" },
    { n: "YouTube",   u: "" }
  ];

  /* SERVICES – one list used for the cards, filters, footer and contact dropdown.
     c = category, n = name, d = description, i = optional icon image (e.g. "images/web.svg"). */
  var SERVICES = [
    /* Development */
    { c: "Development", n: "Software Development", d: "Custom desktop, web and mobile applications engineered for performance and maintainability." },
    { c: "Development", n: "Web Development", d: "Fast, responsive business websites and web platforms with secure APIs, databases and cloud hosting." },
    { c: "Development", n: "Mobile App Development", d: "Android and iOS apps with smooth design, offline support and secure back ends." },
    { c: "Development", n: "E-commerce & Online Stores", d: "Online shops with product catalogues, carts, mobile money and card payments, and order tracking." },
    { c: "Development", n: "API & Backend Development", d: "Secure, scalable APIs and server-side systems that power your apps and websites." },
    { c: "Development", n: "Payments & System Integration", d: "Connect mobile money, card payments, APIs and third-party services into your website, app or business system." },
    { c: "Development", n: "Business Management Systems", d: "Custom POS, inventory, booking, accounting and HR systems tailored to how your business really works." },
    { c: "Development", n: "CRM & ERP Systems", d: "Customer and enterprise systems that bring sales, stock, finance and reporting into one place." },
    { c: "Development", n: "School & Institution Management Systems", d: "Student records, fees, results, attendance and parent portals for schools, colleges and organisations." },
    { c: "Development", n: "Website Maintenance & Support", d: "Updates, bug fixes, backups and monitoring so your website stays fast, secure and online." },

    /* AI & Automation */
    { c: "AI & Automation", n: "AI Automation for Business", d: "Automate repetitive work, customer support, reporting and workflows with AI so your team can focus on growth." },
    { c: "AI & Automation", n: "WhatsApp Business Automation", d: "AI chatbots, auto-replies, catalogues, order handling and broadcast tools that serve customers 24/7." },
    { c: "AI & Automation", n: "AI Chatbots & Virtual Assistants", d: "Chatbots for your website, WhatsApp and social media that answer questions and capture leads." },
    { c: "AI & Automation", n: "AI Engineering", d: "Machine-learning models and intelligent features integrated directly into your products." },
    { c: "AI & Automation", n: "Workflow & Process Automation", d: "Connect your tools and remove manual steps: invoices, notifications, approvals and reports." },

    /* Messaging */
    { c: "Messaging", n: "Bulk SMS Sender", d: "Send promotions, alerts, reminders and OTPs to thousands of contacts at once, with sender ID, scheduling and delivery reports." },
    { c: "Messaging", n: "Bulk WhatsApp Messaging", d: "Reach your customers with approved broadcasts, offers and updates on WhatsApp." },
    { c: "Messaging", n: "Email Marketing Campaigns", d: "Newsletters and automated email sequences with clean templates and open and click tracking." },
    { c: "Messaging", n: "USSD & Short Code Services", d: "Interactive USSD menus and short-code services for payments, registration and information." },

    /* Marketing */
    { c: "Marketing", n: "Advertising & Digital Marketing", d: "Complete campaigns across social media and search that bring real customers to your business." },
    { c: "Marketing", n: "Google & Facebook Ads Management", d: "Targeted ads on Google, Facebook, Instagram and TikTok, tracked and optimised for results." },
    { c: "Marketing", n: "Social Media Management", d: "Content planning, posting and community management that keeps your brand active and visible." },
    { c: "Marketing", n: "SEO & Google Business Profile", d: "Rank higher on Google and get found by local customers searching for what you offer." },
    { c: "Marketing", n: "Content Creation & Copywriting", d: "Website text, product descriptions, ad copy and posts written to attract and convert." },

    /* Design */
    { c: "Design", n: "Logo & Branding", d: "Memorable logos, colour palettes, brand guidelines and stationery for a strong, consistent identity." },
    { c: "Design", n: "Graphics & UI/UX Design", d: "Posters, social media graphics, app and website interfaces designed to look great and be easy to use." },
    { c: "Design", n: "Video Editing & Motion Graphics", d: "Promo videos, reels, explainers and animated logos that make your brand stand out." },
    { c: "Design", n: "Business Cards & Print Design", d: "Business cards, brochures, banners, flyers and packaging artwork ready for the printer." },

    /* Data */
    { c: "Data", n: "Data Analysis & Dashboards", d: "Reports, dashboards and insights that turn raw data into confident business decisions." },
    { c: "Data", n: "Database Design & Management", d: "Well-structured, secure databases with backups, migrations and performance tuning." },
    { c: "Data", n: "Data Entry & Digitisation", d: "Accurate data entry and the conversion of paper records into searchable digital systems." },

    /* Infrastructure */
    { c: "Infrastructure", n: "Hosting, Domains & Email", d: "Domain registration, reliable hosting, SSL security and professional business email." },
    { c: "Infrastructure", n: "Cloud Setup & Deployment", d: "Servers, deployment pipelines and cloud set-up that keep your applications fast and available." },
    { c: "Infrastructure", n: "Cybersecurity & Backups", d: "Security reviews, protection against attacks and automatic backups for your systems and data." },

    /* Consulting & Training */
    { c: "Consulting & Training", n: "IT Consulting & Digital Transformation", d: "Practical advice and roadmaps to move your business processes online and into the cloud." },
    { c: "Consulting & Training", n: "Coding & Digital Skills Training", d: "Hands-on training in web development, data, AI tools and digital marketing for individuals and teams." },
    { c: "Consulting & Training", n: "IT Support & Maintenance", d: "Reliable support for your computers, networks and software when you need it." }
  ];

  /* PROJECTS – REPLACE these samples with your real projects.
     img = screenshot path (e.g. "images/shop.jpg"), link = optional project URL. Leave [] to hide the section. */
  var PROJECTS = [
    { t: "Your Project Name", c: "Web Development",   d: "Describe the problem you solved and the result for the client.",        img: "", link: "" },
    { t: "Your Project Name", c: "WhatsApp & AI",     d: "Describe the automation you built and the time or cost it saved.",       img: "", link: "" },
    { t: "Your Project Name", c: "Branding & Design", d: "Describe the brand identity or campaign you created and its impact.",    img: "", link: "" }
  ];

  /* TESTIMONIALS – REPLACE these placeholders with real client feedback (with permission).
     Leave [] to hide the section until you have real quotes. */
  var TESTIMONIALS = [
    { q: "Add a real client testimonial here: what problem you solved and the result they got.", n: "Client Name", r: "Company, City", img: "" },
    { q: "Add a real client testimonial here: what it was like to work with your team.",         n: "Client Name", r: "Company, City", img: "" },
    { q: "Add a real client testimonial here: how your solution helped their business grow.",    n: "Client Name", r: "Company, City", img: "" }
  ];

  var INDUSTRIES = ["Retail & Shops", "Education & Schools", "Healthcare", "Finance & SACCOs", "Hospitality & Tourism", "Logistics & Transport", "Real Estate", "NGOs & Non-profits", "Agriculture", "Startups & SMEs"];

  var TECH = ["HTML & CSS", "JavaScript", "React", "Node.js", "Python", "PHP & Laravel", "MySQL", "PostgreSQL", "WhatsApp Business API", "SMS Gateways", "Mobile Money APIs", "Power BI", "Figma", "Cloud Hosting"];

  /* TEAM – only YOU can change this list (there is no add/remove in the browser).
     photo = image path (e.g. "images/john.jpg"). Leave "" to show initials. */
  var TEAM = [
    { name: "EMANUEL DUWE",   role: "Founder & CEO",            bio: "Leads NEXORA's vision and client strategy.", photo: "ceo.png" },
    { name: "WOLFGANG PASCAL",   role: "AI & Data Scientist", bio: "Designs and ships robust web platforms.",    photo: "mozart.jpg" },
    { name: "JACKSON MLAY", role: "Lead Full-Stack Engineer ",      bio: "Turns data into models and decisions.",      photo: "kiso.jpg" },
    { name: "FURAHINI DANIEL",  role: "Creative Director: (Certified ADOBE professional)",        bio: "Crafts brands, interfaces and visuals.",     photo: "faar3.jpeg" }
  ];

  /* Optional: load the team from your own database/API instead of TEAM.
     Set a URL returning JSON like [{"name":"..","role":"..","bio":"..","photo":".."}]. Leave "" to use TEAM. */
  var TEAM_URL = "";

  /* FAQ – edit the answers so they match your real policies. */
  var FAQ = [
    { q: "How do I get a quote?", a: "Use the contact form, choose the service you need and describe your project. We reply with questions, next steps and a quote, usually within one working day." },
    { q: "How long does a project take?", a: "It depends on the scope. A simple business website can be ready in a few weeks, while custom systems take longer. We agree a clear timeline with you before we start." },
    { q: "Can you connect mobile money, WhatsApp and SMS to my system?", a: "Yes. Payments, WhatsApp automation and bulk SMS are part of our everyday work, and we can integrate them into your website, app or business system." },
    { q: "Do you offer support after launch?", a: "Yes. We offer maintenance and support packages covering updates, security, backups and improvements so your system keeps running smoothly." },
    { q: "Who owns the final work?", a: "You do. Once a project is fully paid, you receive the files, source code and access details for what we built for you." },
    { q: "Can I order just one service?", a: "Of course. You can start with a single service, such as a logo or a website, and add more as your business grows." }
  ];

  /* ===================================================================== */

  function $(id) { return document.getElementById(id); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function initials(name) {
    return (name || "?").split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
  }
  function categories() {
    var list = [];
    SERVICES.forEach(function (s) { if (list.indexOf(s.c) === -1) list.push(s.c); });
    return list;
  }
  function delay(i, per) { return ' style="--d:' + ((i % 3) * (per || 80)) + 'ms"'; }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(text) {
    var t = $("toast");
    if (!t) return;
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 4200);
  }

  /* ---------- basics: logo, contact info, footer, WhatsApp ---------- */
  function initBasics() {
    if (LOGO_SRC && $("logoSlot")) $("logoSlot").innerHTML = '<img src="' + esc(LOGO_SRC) + '" alt="NEXORA logo">';

    $$("[data-contact]").forEach(function (el) {
      var key = el.getAttribute("data-contact");
      if (!CONTACT[key]) return;
      el.textContent = CONTACT[key];
      if (key === "email") el.href = "mailto:" + CONTACT.email;
      if (key === "phone") el.href = "tel:" + CONTACT.phone.replace(/\s+/g, "");
    });

    $("footerServices").innerHTML = categories().map(function (c) {
      return '<li><a href="#services" data-cat-link="' + esc(c) + '">' + esc(c) + "</a></li>";
    }).join("");

    $("socialLinks").innerHTML = SOCIAL.filter(function (s) { return s.u; }).map(function (s) {
      return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.n) + "</a>";
    }).join("");

    $("year").textContent = new Date().getFullYear();

    if (CONTACT.whatsapp) {
      var a = document.createElement("a");
      a.className = "wa-float";
      a.href = "https://wa.me/" + 255679620891;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", "Chat with NEXORA on WhatsApp");
      a.textContent = "Chat on WhatsApp";
      document.body.appendChild(a);
    }
  }

  /* ---------- theme (dark / light) ---------- */
  function initTheme() {
    var btn = $("themeBtn"), root = document.documentElement;
    function apply(mode) {
      if (mode === "light") root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
      var isLight = mode === "light";
      btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      btn.firstChild.innerHTML = isLight ? "&#9790;" : "&#9728;";
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", isLight ? "#f7f9fd" : "#070d1a");
    }
    apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next);
      try { localStorage.setItem("nexora-theme", next); } catch (e) {}
    });
  }

  /* ---------- header, progress bar, active link, back-to-top, mobile menu ---------- */
  function initHeader() {
    var header = $("siteHeader"), btn = $("menuBtn"), menu = $("menu"), bar = $("progress"), top = $("toTop");
    var links = $$("#menu a");
    var ticking = false;

    function onScroll() {
      ticking = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("scrolled", y > 8);
      bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
      top.hidden = y < 700;

      var current = links[0].getAttribute("href");
      links.forEach(function (a) {
        var sec = document.querySelector(a.getAttribute("href"));
        if (sec && sec.getBoundingClientRect().top <= 160) current = a.getAttribute("href");
      });
      if (max > 0 && y >= max - 4) current = "#contact";
      links.forEach(function (a) {
        var on = a.getAttribute("href") === current;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    function closeMenu() { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Open menu"); }
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("open") && !menu.contains(e.target) && !btn.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- services: cards + search + category filters ---------- */
  function initServices() {
    var grid = $("servicesGrid"), bar = $("serviceFilters"), search = $("serviceSearch");
    var count = $("svcCount"), none = $("noResults");
    var state = { cat: "All", q: "" };

    grid.innerHTML = SERVICES.map(function (s, i) {
      var icon = s.i ? '<img src="' + esc(s.i) + '" alt="">' : "";
      return '<div class="card service-card reveal"' + delay(i) + ' data-cat="' + esc(s.c) + '" data-text="' + esc((s.n + " " + s.d + " " + s.c).toLowerCase()) + '">' +
        '<div class="icon">' + icon + "</div>" +
        '<span class="tag">' + esc(s.c) + "</span>" +
        "<h3>" + esc(s.n) + "</h3><p>" + esc(s.d) + "</p>" +
        '<a class="link" href="#contact" data-service="' + esc(s.n) + '">Request this service &rarr;</a></div>';
    }).join("") +
      '<div class="card cta-card reveal" data-cat="*"><div><h3>Have something in mind?</h3>' +
      "<p>Tell us about it and we'll suggest the best solution.</p>" +
      '<div class="actions" style="justify-content:center"><a class="btn btn-primary btn-sm" href="#contact">Contact us</a></div></div></div>';

    bar.innerHTML = ["All"].concat(categories()).map(function (c, i) {
      return '<button type="button" class="chip' + (i === 0 ? " active" : "") + '" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
    }).join("");

    function apply() {
      var shown = 0, q = state.q.trim().toLowerCase();
      $$(".service-card", grid).forEach(function (card) {
        var okCat = state.cat === "All" || card.getAttribute("data-cat") === state.cat;
        var okText = !q || card.getAttribute("data-text").indexOf(q) !== -1;
        var visible = okCat && okText;
        card.hidden = !visible;
        if (visible) shown++;
      });
      var cta = grid.querySelector(".cta-card");
      if (cta) cta.hidden = shown === 0;
      none.hidden = shown !== 0;
      count.textContent = "Showing " + shown + " of " + SERVICES.length + " services";
    }

    bar.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      state.cat = b.getAttribute("data-filter");
      $$(".chip", bar).forEach(function (x) {
        var on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-pressed", on);
      });
      apply();
    });
    search.addEventListener("input", function () { state.q = search.value; apply(); });

    /* footer category links jump to services with that filter */
    document.addEventListener("click", function (e) {
      var l = e.target.closest("[data-cat-link]");
      if (!l) return;
      var btn = bar.querySelector('[data-filter="' + l.getAttribute("data-cat-link") + '"]');
      if (btn) btn.click();
    });

    /* "Request this service" preselects it in the contact form */
    grid.addEventListener("click", function (e) {
      var link = e.target.closest("[data-service]");
      if (link) $("service").value = link.getAttribute("data-service");
    });

    apply();
  }

  /* ---------- projects, testimonials, industries, technologies, FAQ ---------- */
  function initContentBlocks() {
    var pg = $("projectsGrid");
    if (PROJECTS.length) {
      pg.innerHTML = PROJECTS.map(function (p, i) {
        var media = p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.t) + '" loading="lazy">' : esc(p.c);
        var link = p.link ? '<a class="link" href="' + esc(p.link) + '" target="_blank" rel="noopener">View project &rarr;</a>' : "";
        return '<article class="card project reveal"' + delay(i) + '><div class="project-media">' + media + "</div>" +
          '<span class="tag">' + esc(p.c) + "</span><h3>" + esc(p.t) + "</h3><p>" + esc(p.d) + "</p>" + link + "</article>";
      }).join("");
    } else { $("work").remove(); }

    var tg = $("testimonialsGrid");
    if (TESTIMONIALS.length) {
      tg.innerHTML = TESTIMONIALS.map(function (t, i) {
        var av = t.img ? '<img src="' + esc(t.img) + '" alt="">' : esc(initials(t.n));
        return '<figure class="card quote reveal"' + delay(i) + "><blockquote>" + esc(t.q) + '</blockquote><figcaption class="who"><span class="avatar">' + av + "</span><div><b>" + esc(t.n) + "</b><span>" + esc(t.r) + "</span></div></figcaption></figure>";
      }).join("");
    } else { $("testimonials").remove(); }

    $("industriesList").innerHTML = INDUSTRIES.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("");
    $("techList").innerHTML = TECH.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("");

    var faq = $("faqList");
    faq.innerHTML = FAQ.map(function (f) {
      return '<details class="reveal"><summary>' + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
    faq.addEventListener("toggle", function (e) {
      if (!e.target.open) return;
      $$("details", faq).forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }

  /* ---------- team ---------- */
  function drawTeam(grid, list) {
    grid.innerHTML = list.map(function (m, i) {
      return '<div class="card member reveal"' + delay(i) + ">" +
        '<div class="photo">' + (m.photo ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" loading="lazy">' : esc(initials(m.name))) + "</div>" +
        "<h3>" + esc(m.name) + '</h3><div class="role">' + esc(m.role) + "</div><p>" + esc(m.bio || "") + "</p></div>";
    }).join("") || "<p>Team coming soon.</p>";
    observeReveals(grid);
  }
  function initTeam() {
    var grid = $("teamGrid");
    drawTeam(grid, TEAM);
    if (TEAM_URL) {
      fetch(TEAM_URL).then(function (r) { return r.json(); })
        .then(function (list) { if (Array.isArray(list) && list.length) drawTeam(grid, list); })
        .catch(function () { /* keep the built-in list if the request fails */ });
    }
  }

  /* ---------- contact form ---------- */
  function initContact() {
    var form = $("contactForm"), el = form.elements, msg = $("formMsg");

    var html = '<option value="">Select a service…</option>';
    categories().forEach(function (cat) {
      html += '<optgroup label="' + esc(cat) + '">' +
        SERVICES.filter(function (s) { return s.c === cat; })
          .map(function (s) { return '<option value="' + esc(s.n) + '">' + esc(s.n) + "</option>"; }).join("") +
        "</optgroup>";
    });
    html += '<option value="Other / Not sure yet">Other / Not sure yet</option>';
    el["service"].innerHTML = html;

    function setErr(name, text) {
      var box = $("err-" + name);
      if (box) box.textContent = text || "";
      el[name].setAttribute("aria-invalid", text ? "true" : "false");
    }
    function validate() {
      var ok = true;
      var v = {
        name: el["name"].value.trim(), email: el["email"].value.trim(), phone: el["phone"].value.trim(),
        service: el["service"].value, message: el["message"].value.trim()
      };
      setErr("name", v.name.length < 2 ? "Please enter your full name." : ""); if (v.name.length < 2) ok = false;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email);
      setErr("email", emailOk ? "" : "Please enter a valid email address."); if (!emailOk) ok = false;
      var phoneOk = !v.phone || /^[+\d][\d\s()-]{6,}$/.test(v.phone);
      setErr("phone", phoneOk ? "" : "Please enter a valid phone number."); if (!phoneOk) ok = false;
      setErr("service", v.service ? "" : "Please choose a service."); if (!v.service) ok = false;
      var msgOk = v.message.length >= 10;
      setErr("message", msgOk ? "" : "Please describe your project (at least 10 characters)."); if (!msgOk) ok = false;
      return ok ? v : null;
    }

    ["name", "email", "phone", "service", "message"].forEach(function (n) {
      el[n].addEventListener("blur", function () { if (el[n].value || el[n].getAttribute("aria-invalid") === "true") validate(); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = validate();
      if (!v) {
        msg.className = "msg err";
        msg.textContent = "Please fix the highlighted fields and try again.";
        return;
      }
      var timeline = el["timeline"].value;
      var body =
        "Hello NEXORA, my name is " + v.name + ".\n" +
        "Service: " + v.service + "\n" +
        (timeline ? "Timeline: " + timeline + "\n" : "") +
        "Email: " + v.email + (v.phone ? "\nPhone: " + v.phone : "") + "\n\n" + v.message;

      var url = CONTACT.whatsapp
        ? "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(body)
        : "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Enquiry: " + v.service) + "&body=" + encodeURIComponent(body);

      msg.className = "msg ok";
      msg.textContent = "Thank you, " + v.name + "! " + (CONTACT.whatsapp ? "Opening WhatsApp so you can send your request…" : "Opening your email app to send your request…");
      toast("Thanks! Your request is ready to send.");
      window.open(url, CONTACT.whatsapp ? "_blank" : "_self", "noopener");
      form.reset();
      ["name", "email", "phone", "service", "message"].forEach(function (n) { setErr(n, ""); });
    });
  }

  /* ---------- reveal on scroll + counters ---------- */
  var revealObserver = null;
  function observeReveals(root) {
    var els = $$(".reveal", root);
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("show"); el.classList.remove("reveal"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          el.classList.add("show");
          revealObserver.unobserve(el);
          /* after the entrance animation, drop the helper classes so hover effects work normally */
          setTimeout(function () { el.classList.remove("reveal", "show"); el.style.removeProperty("--d"); }, 1100);
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  function initCounters() {
    $$("[data-from='services']").forEach(function (el) { el.setAttribute("data-count", SERVICES.length); });
    var els = $$("[data-count]");
    function run(el) {
      var target = +el.getAttribute("data-count"), suffix = el.getAttribute("data-suffix") || "", n = 0;
      var step = Math.max(1, Math.ceil(target / 60));
      var t = setInterval(function () {
        n += step;
        if (n >= target) { n = target; clearInterval(t); }
        el.textContent = n + suffix;
      }, 22);
    }
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || ""); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initBasics();
    initTheme();
    initHeader();
    initServices();
    initContentBlocks();
    initTeam();
    initContact();
    observeReveals(document);
    initCounters();
  });
})();