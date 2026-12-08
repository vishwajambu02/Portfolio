const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const wait = function (ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); };

// ---------- Typing helper ----------
function typeText(el, text, speed) {
  return new Promise(function (resolve) {
    let i = 0;
    const timer = setInterval(function () {
      i++;
      el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(timer); resolve(); }
    }, speed);
  });
}

// ---------- Splash: VJ -> Vishwa Jambu -> typed role -> curtains open ----------
const splash = document.getElementById("splash");
let splashFinished = false;

function finishSplash() {
  if (splashFinished) return;
  splashFinished = true;
  if (splash) splash.classList.add("open");
  root.classList.add("ready");
  startHeroTyping();
  setTimeout(function () {
    root.classList.add("splash-done");
    if (splash) splash.remove();
  }, 1100);
}

async function runSplash() {
  const nameBox = document.getElementById("splash-name");
  const roleBox = document.getElementById("splash-role");
  await wait(900);
  if (splashFinished) return;
  splash.classList.add("step2");
  await wait(350);
  if (splashFinished) return;
  nameBox.classList.add("typing");
  await typeText(nameBox, "Vishwa Jambu", 55);
  nameBox.classList.remove("typing");
  if (splashFinished) return;
  await wait(100);
  roleBox.classList.add("typing");
  await typeText(roleBox, "Full Stack Web Developer", 22);
  roleBox.classList.remove("typing");
  if (splashFinished) return;
  await wait(300);
  finishSplash();
}

// ---------- Hero: auto-typing role ----------
let heroTypingStarted = false;
function startHeroTyping() {
  if (heroTypingStarted) return;
  heroTypingStarted = true;
  const el = document.getElementById("typed");
  if (!el || reduceMotion) return;
  const phrases = ["Full Stack Web Developer", "Flask & Node.js Builder", "React Enthusiast", "B.Tech CSE Student"];
  let p = 0, c = 0, deleting = false;
  el.textContent = "";
  function tick() {
    const word = phrases[p];
    if (!deleting) {
      c++;
      el.textContent = word.slice(0, c);
      if (c === word.length) { deleting = true; return setTimeout(tick, 2000); }
      return setTimeout(tick, 85);
    }
    c--;
    el.textContent = word.slice(0, c);
    if (c === 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(tick, 400); }
    setTimeout(tick, 40);
  }
  setTimeout(tick, 1400);
}

if (reduceMotion || !splash) {
  if (splash) splash.remove();
  root.classList.add("ready", "splash-done");
  startHeroTyping();
} else {
  // Splash plays once per browser session; repeat visits go straight in
  let seen = false;
  try { seen = sessionStorage.getItem("splashSeen") === "1"; sessionStorage.setItem("splashSeen", "1"); } catch (e) {}
  if (seen) {
    splash.remove();
    root.classList.add("ready", "splash-done");
    startHeroTyping();
  } else {
    root.classList.add("show-splash");
    splash.addEventListener("click", finishSplash);
    runSplash();
  }
}

// ---------- Header: scroll progress, shadow, active link ----------
const header = document.querySelector("header");
const progress = document.getElementById("progress");
const navLinks = Array.prototype.slice.call(document.querySelectorAll("#nav a:not(.icon)"));
const blobs = document.querySelectorAll(".blob");

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
  header.classList.toggle("scrolled", window.scrollY > 10);
  if (!reduceMotion) {
    blobs.forEach(function (b, i) { b.style.translate = "0 " + (window.scrollY * (i ? -0.08 : 0.1)) + "px"; });
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (!e.isIntersecting) return;
    navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(function (s) { sectionObserver.observe(s); });

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", function (e) {
  if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

// ---------- Scroll reveal (tiles get a staggered delay) ----------
document.querySelectorAll(".tiles").forEach(function (list) {
  Array.prototype.forEach.call(list.children, function (li, i) { li.style.setProperty("--i", i); });
});
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

// ---------- Mouse effects: glow, tilt cards, magnetic buttons ----------
if (finePointer && !reduceMotion) {
  const glow = document.getElementById("glow");
  window.addEventListener("mousemove", function (e) {
    glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
  }, { passive: true });

  document.querySelectorAll(".tilt").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(900px) rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg) translateY(-4px)";
    });
    card.addEventListener("mouseleave", function () { card.style.transform = ""; });
  });

  document.querySelectorAll(".magnetic").forEach(function (btn) {
    btn.addEventListener("mousemove", function (e) {
      const r = btn.getBoundingClientRect();
      btn.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.25 + "px," + (e.clientY - r.top - r.height / 2) * 0.35 + "px)";
    });
    btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
  });
} else {
  const glow = document.getElementById("glow");
  if (glow) glow.remove();
}

// ---------- Copy buttons ----------
document.querySelectorAll(".copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const text = btn.getAttribute("data-copy");
    const done = function () {
      btn.textContent = "Copied";
      btn.classList.add("done");
      setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1500);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done);
  });
});

// ---------- Contact form: send without leaving the page ----------
// ---------- Contact form: send without leaving the page ----------
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const sendBtn = document.getElementById("send-btn");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const keyField = form.querySelector('[name="access_key"]');
    if (!keyField || !keyField.value || keyField.value.indexOf("__WEB3FORMS_KEY__") !== -1) {
      statusEl.textContent = "Setup error: access key is missing.";
      console.error("Web3Forms access key was not replaced. Check the build command or paste the key directly.");
      return;
    }

    statusEl.textContent = "Sending...";
    if (sendBtn) sendBtn.disabled = true;

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(form)
    }).then(function (r) {
      return r.json();
    }).then(function (data) {
      if (!data.success) throw new Error(data.message || "Unknown error");
      form.reset();
      statusEl.textContent = "Message sent. I'll reply soon.";
    }).catch(function (err) {
      console.error("Web3Forms error:", err);
      statusEl.textContent = "Could not send: " + err.message + ". Please email me directly.";
    }).finally(function () {
      if (sendBtn) sendBtn.disabled = false;
    });
  });
}
