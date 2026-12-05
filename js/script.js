const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Splash screen: types the name, then hides ----------
const splash = document.getElementById("splash");

function closeSplash() {
  splash.classList.add("hide");
}

if (!reduceMotion) {
  document.documentElement.classList.add("show-splash");
  const nameBox = document.getElementById("splash-name");
  const name = "Vishwa Jambu";
  let i = 0;

  const typing = setInterval(function () {
    i++;
    nameBox.textContent = name.slice(0, i);
    if (i === name.length) clearInterval(typing);
  }, 130);

  setTimeout(closeSplash, 3200);
}

// ---------- Sections fade in while scrolling ----------
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll(".reveal").forEach(function (section) {
    observer.observe(section);
  });
}

// ---------- Copy buttons ----------
document.querySelectorAll(".copy").forEach(function (button) {
  button.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied";
    } catch (error) {
      button.textContent = "Copy failed";
    }
    setTimeout(function () { button.textContent = "Copy"; }, 1500);
  });
});

// ---------- Contact form ----------
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  statusText.textContent = "Sending...";

  try {
    const response = await fetch("https://formsubmit.co/ajax/vishwaj@myyahoo.com", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== "true") throw new Error();

    statusText.textContent = "Thank you! Your message has been sent.";
    form.reset();
  } catch (error) {
    statusText.textContent = "Message not sent. Please email vishwaj@myyahoo.com directly.";
  }
});
// ---------- Nav bar: progress line and shadow ----------
const header = document.querySelector("header");
const progress = document.getElementById("progress");

window.addEventListener("scroll", function () {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + "%";
  header.classList.toggle("scrolled", window.scrollY > 50);
});