// ---------- Theme (dark / light) ----------
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const links = document.getElementById("links");

menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  })
);

// ---------- Typing effect ----------
const words = ["B.Tech Student", "CS-DS Branch ka student", "Web Developer (Beginner)"];
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let w = 0, c = 0, deleting = false;

function type() {
  const word = words[w];
  typedEl.textContent = word.slice(0, c);

  if (!deleting && c < word.length) {
    c++;
    setTimeout(type, 90);
  } else if (!deleting && c === word.length) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (deleting && c > 0) {
    c--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    w = (w + 1) % words.length;
    setTimeout(type, 300);
  }
}

if (reduceMotion) {
  typedEl.textContent = words[0];
} else {
  type();
}

// ---------- Skill bars: screen par aane par fill ho ----------
const fills = document.querySelectorAll(".fill");

function fillBar(el) {
  el.style.width = el.dataset.level + "%";
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        fillBar(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  fills.forEach((el) => observer.observe(el));
} else {
  fills.forEach(fillBar);
}

// ---------- Active nav link ----------
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  links.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

// ---------- Contact form ----------
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

function check(inputId, errId, message, valid) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  input.classList.toggle("bad", !valid);
  err.textContent = valid ? "" : message;
  return valid;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const msg = document.getElementById("cMsg").value.trim();

  const okName = check("cName", "eName", "Apna naam likhiye.", name.length >= 2);
  const okEmail = check("cEmail", "eEmail", "Sahi email daaliye.", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  const okMsg = check("cMsg", "eMsg", "Message likhiye.", msg.length > 0);

  if (!(okName && okEmail && okMsg)) {
    note.textContent = "";
    return;
  }

  // Backend nahi hai, isliye message email app mein khulta hai
  const subject = encodeURIComponent("Portfolio se message: " + name);
  const body = encodeURIComponent("Naam: " + name + "\nEmail: " + email + "\n\n" + msg);
  window.location.href = "mailto:avinashgupta26379@gmail.com?subject=" + subject + "&body=" + body;

  note.textContent = "Aapka email app khul raha hai. Wahan Send dabaiye.";
  form.reset();
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();