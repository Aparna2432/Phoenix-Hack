/* ===== EDIT THESE ===== */
const EVENT_START = "2027-01-23T09:00:00-05:00"; // Kickoff, Eastern time
// Schedule: [time, activity, location]. Add, remove or reorder lines.
const SCHEDULE = [
  ["9:00–9:30 am","Kickoff",""],
  ["9:30–10:00 am","Key speakers",""],
  ["10:00 am–12:00 pm","Phoenix Tank",""],
  ["12:00–1:00 pm","Lunch",""],
  ["1:00–2:00 pm","Debate",""],
  ["2:00–4:00 pm","Judging",""],
  ["4:00–5:00 pm","Awards",""]
];
/* ====================== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.documentElement.classList.add("js");
$("#day").innerHTML = SCHEDULE.map(([t,a,l]) => `<li><time>${t}</time><div><h4>${a}</h4><p>${l}</p></div></li>`).join("");

function tick(){
  let s = Math.max(0, Math.floor((new Date(EVENT_START) - Date.now())/1000));
  const v = {d:Math.floor(s/86400), h:Math.floor(s/3600)%24, m:Math.floor(s/60)%60, s:s%60};
  for (const k in v) $(`[data-u="${k}"]`).textContent = v[k];
}
tick(); setInterval(tick, 1000);

const menu = $("#menu"), tabs = $("#tabs");
const setMenu = open => { tabs.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!tabs.classList.contains("open"));
tabs.onclick = () => setMenu(false);

new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add("seen"); o.disconnect(); } }, {threshold:.35}).observe($(".tank"));

function spy(){
  const line = innerHeight * .4, passed = el => el.getBoundingClientRect().top < line;
  $$(".rail a").forEach(a => a.classList.toggle("done", passed($(a.hash))));
  const current = $$("main>section").filter(passed).pop();
  $$("#tabs a").forEach(a => a.classList.toggle("on", !!current && a.hash === "#" + current.id));
}
addEventListener("scroll", spy, {passive:true}); spy();

