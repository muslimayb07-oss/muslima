const $ = (s) => document.querySelector(s);

// Ovozsiz aylanadigan ko‘rinish: faqat ekranda turganda o‘ynaydi
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const watcher = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !calm && !document.querySelector("#player").open) target.play().catch(() => {});
    else target.pause();
  });
}, { threshold: 0.35 });

// boshi: kartadagi ko‘rinish videoning nechanchi soniyasidan boshlanishi
function preview(src, boshi) {
  const el = document.createElement("video");
  Object.assign(el, { muted: true, loop: true, playsInline: true, preload: "metadata", src: `${src}#t=${boshi || 1}` });
  if (boshi) el.addEventListener("timeupdate", () => {
    if (el.currentTime < boshi - 0.5 || el.currentTime > boshi + 8) el.currentTime = boshi;
  });
  el.setAttribute("aria-hidden", "true");
  watcher.observe(el);
  return el;
}

if (SOZLAMALAR.showreel) $("#reel").prepend(preview(SOZLAMALAR.showreel));

// Loyihalar
const grid = $("#projectGrid");
SOZLAMALAR.loyihalar.forEach((p) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "project";
  card.innerHTML = `<span class="cover"></span><h3></h3><small></small>`;
  card.querySelector("h3").textContent = p.nom;
  card.querySelector("small").textContent = p.izoh;
  const cover = card.querySelector(".cover");
  cover.style.backgroundImage = p.muqova
    ? `url("${p.muqova}")`
    : `linear-gradient(145deg, var(--${p.ranglar[0]}), var(--${p.ranglar[1]}))`;
  if (p.video && !p.muqova) cover.append(preview(p.video, p.boshi));
  if (p.rasm) cover.classList.add("is-image");
  if (p.namuna) cover.insertAdjacentHTML("beforeend", '<em class="sample-video">Namuna</em>');
  card.addEventListener("click", () => (p.rasm ? openPlayer("", p.muqova, p.nom) : openPlayer(p.video)));
  grid.append(card);
});

// Video oynasi
const player = $("#player");
const video = $("#video");

function openPlayer(src, image, title) {
  $("#tgLink").hidden = true;
  const img = $("#posterImg");
  img.hidden = !image;
  img.classList.toggle("qr", title === "Telegram QR kod");
  if (image) { img.removeAttribute("src"); img.src = image; img.alt = title || ""; }
  player.classList.toggle("wide", Boolean(image));
  video.hidden = !src;
  $("#playerNote").hidden = Boolean(src || image);
  if (src) {
    video.src = src;
    video.play().catch(() => {});
  }
  document.querySelectorAll(".cover video, .reel video").forEach((v) => v.pause());
  player.showModal();
}

player.addEventListener("close", () => {
  // ekrandagi ko‘rinishlarni qayta yoqamiz
  document.querySelectorAll(".cover video, .reel video").forEach((v) => { watcher.unobserve(v); watcher.observe(v); });
  video.pause();
  video.removeAttribute("src");
  video.load();
});
$("#closePlayer").addEventListener("click", () => player.close());
player.addEventListener("click", (e) => { if (e.target === player) player.close(); });
$("#showreel").addEventListener("click", () => openPlayer(SOZLAMALAR.showreel));
$("#reelPlay").addEventListener("click", () => openPlayer(SOZLAMALAR.showreel));

// "Barcha ishlar": telefonda 3 ta, kengroq ekranda 6 tadan ortig‘i yashirin
const moreBtn = $("#moreBtn");
const phone = matchMedia("(max-width: 760px)");

function updateProjects() {
  const all = grid.classList.contains("all");
  const limit = phone.matches ? 3 : 9;
  [...grid.children].forEach((card, i) => { card.hidden = !all && i >= limit; });
  moreBtn.parentElement.hidden = all || grid.children.length <= limit;
}
moreBtn.addEventListener("click", () => { grid.classList.add("all"); updateProjects(); });
phone.addEventListener("change", updateProjects);
updateProjects();

// Aloqa tugmalari
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

document.querySelectorAll("[data-contact]").forEach((link) => {
  const key = link.dataset.contact;
  const value = SOZLAMALAR.aloqa[key];
  if (key === "telegram" && SOZLAMALAR.aloqa.telegramQR) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openPlayer("", SOZLAMALAR.aloqa.telegramQR, "Telegram QR kod");
      const tg = $("#tgLink");
      tg.href = value;
      tg.hidden = !value;
    });
  }
  if (!value) link.hidden = true;
  if (value) {
    link.href = key === "email" ? "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(value) : value;
    link.target = "_blank"; link.rel = "noopener";
  } else {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Bu havola hali qo‘shilmagan");
    });
  }
});

// Tayyor xabar namunasi
const msg = $("#msg");
const chips = $("#chips");
const xizmatlar = SOZLAMALAR.xabar.xizmatlar;
const shablon = (x) =>
  `Assalomu alaykum, Muslima! Men [ismingiz]. Saytingizdagi ishlaringiz menga juda yoqdi. ${x} bo‘yicha buyurtma bermoqchiman. Muddat va narxi haqida ma’lumot bera olasizmi?`;

xizmatlar.forEach((x, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = x;
  b.setAttribute("aria-pressed", i === 0);
  b.addEventListener("click", () => {
    chips.querySelectorAll("button").forEach((c) => c.setAttribute("aria-pressed", c === b));
    msg.value = shablon(x);
  });
  chips.append(b);
});
msg.value = shablon(xizmatlar[0]);

function tayyorMi() {
  if (/\[[^\]]*\]/.test(msg.value)) { toast("Avval [ismingiz] o‘rniga ismingizni yozing"); msg.focus(); return false; }
  return Boolean(msg.value.trim());
}

$("#sendTg").addEventListener("click", async () => {
  if (!tayyorMi()) return;
  try { await navigator.clipboard.writeText(msg.value); toast("Xabar nusxalandi. Telegramda joylashtiring"); }
  catch { msg.select(); toast("Xabarni nusxalab, Telegramda joylashtiring"); }
  window.open(SOZLAMALAR.aloqa.telegram, "_blank", "noopener");
});

$("#sendMail").addEventListener("click", () => {
  if (!tayyorMi()) return;
  const q = "&su=" + encodeURIComponent(SOZLAMALAR.xabar.mavzu) + "&body=" + encodeURIComponent(msg.value);
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(SOZLAMALAR.aloqa.email) + q, "_blank", "noopener");
});

// Telefon menyusi
const burger = $("#burger");
const menu = $("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Lenta uzluksiz aylanishi uchun: guruhni ikki marta keng ekranni to‘ldiradigan qilamiz
const track = $("#marquee");
const group = track.firstElementChild;
group.innerHTML += group.innerHTML;
track.append(group.cloneNode(true));

// Skroll qilganda paydo bo‘lish
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
