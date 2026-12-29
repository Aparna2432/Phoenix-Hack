(() => {
const all = s => [...document.querySelectorAll(s)], one = s => document.querySelector(s);
const add = (parent, cls, tag = "div") => { const e = document.createElement(tag); e.className = cls; e.setAttribute("aria-hidden", "true"); parent.append(e); return e; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Centre the hero text under "Hack"
const hack = one(".hero h1 span+span"), intro = one(".intro");
const centre = () => intro.style.width = innerWidth > 1000 ? Math.max(hack.offsetWidth, 420) + "px" : "";
addEventListener("resize", centre); document.fonts.ready.then(centre); centre();

// Progress bar, sliding nav underline, current stage
const bar = add(one(".nav"), "progress"), ink = add(one("#tabs"), "ink", "span");
const update = () => {
  bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  const a = one("#tabs a.on:not(.cta)");
  ink.style.opacity = a && innerWidth > 1000 ? 1 : 0;
  if (a) { ink.style.left = a.offsetLeft + "px"; ink.style.width = a.offsetWidth + "px"; }
  const now = all(".stage").filter(s => s.getBoundingClientRect().top < innerHeight * .4).pop();
  all(".rail a").forEach(l => l.classList.toggle("now", !!now && l.hash === "#" + now.id));
};
addEventListener("scroll", update, {passive:true}); addEventListener("resize", update); update();

// Countdown digit transition
all(".count b").forEach(b => { let last = b.textContent; new MutationObserver(() => {
  if (b.textContent === last) return; last = b.textContent;
  b.classList.remove("flip"); void b.offsetWidth; b.classList.add("flip");
}).observe(b, {childList:true}); });

if (calm) return;
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.1});
all(".pad>h2,.pad>p,details,.day li,.head p,.date,.stage>div:not(.curtain):not(#tank-art):not(.versus),.steps li,.asks,.stage>h3:not(.tank h3),.explain,.side,.crit,.gform")
  .forEach((e, i) => { if (e.closest(".tank") && e.tagName === "H3") return; e.classList.add("r"); e.style.transitionDelay = (e.matches("li,details") ? (i % 6) * 70 : 0) + "ms"; io.observe(e); });
})();
