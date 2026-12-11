/* Концепты 12.12 · общее поведение: контакты, меню, типограф, окно «Напишите Полине» */
const BOT = "lawyer_shumilova_bot";
const tg = s => "https://t.me/" + BOT + (s ? "?start=" + s : "");
const LINKS = {
  tel: "tel:+79029748535", telText: "+7 902 974-85-35",
  tg: "https://t.me/m/pOx546ZYYzcy",
  mx: "https://max.ru/u/f9LHodD0cOK7s3Y26PbSk1GNMjT2nX8Bf_NqrEKoMQeEwxoD-S_ICeR6uXs",
  wa: "https://wa.me/79029748535"
};
document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="tg" viewBox="0 0 48 48"><path fill="currentColor" d="M23.95 13A11 11 0 1 0 24 13h-.05Zm4.55 6.62c.09 0 .3.02.43.13.08.08.14.18.15.3.02.08.04.28.02.43-.17 1.74-.88 5.96-1.25 7.9-.15.83-.46 1.1-.75 1.13-.64.06-1.12-.42-1.74-.83-.97-.63-1.52-1.03-2.45-1.65-1.09-.71-.39-1.11.24-1.75.16-.17 2.97-2.73 3.03-2.96 0-.03.01-.14-.05-.2-.07-.05-.16-.03-.23-.02-.1.02-1.64 1.05-4.64 3.07-.44.3-.84.45-1.19.44-.4 0-1.15-.22-1.71-.4-.69-.23-1.24-.35-1.19-.73.03-.2.3-.4.82-.61 3.2-1.4 5.34-2.32 6.41-2.76 3.06-1.27 3.69-1.5 4.1-1.5Z"/></symbol><symbol id="wa" viewBox="0 0 48 48"><path fill="currentColor" d="M29.02 26.18c-.28-.13-1.61-.79-1.86-.88-.25-.1-.43-.14-.62.13-.18.28-.7.89-.86 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.43-2.19-1.35a8.2 8.2 0 0 1-1.52-1.89c-.16-.27-.02-.42.12-.56.13-.12.28-.31.41-.47.14-.16.18-.27.27-.46.1-.18.05-.34-.02-.47-.07-.14-.61-1.48-.84-2.02-.22-.53-.45-.46-.61-.47h-.53c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27s.97 2.64 1.11 2.82c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.56.58.65.2 1.24.18 1.71.1.53-.07 1.61-.65 1.84-1.29.23-.63.23-1.18.16-1.3-.07-.11-.25-.18-.52-.31ZM24.05 32.97a9.1 9.1 0 0 1-4.62-1.26l-.33-.2-3.43.9.92-3.34-.22-.34a9.06 9.06 0 1 1 7.68 4.24Zm7.71-16.77A10.8 10.8 0 0 0 24.05 13a10.9 10.9 0 0 0-9.45 16.35L13.05 35l5.78-1.52a10.9 10.9 0 0 0 16.12-9.57 10.9 10.9 0 0 0-3.19-7.71Z"/></symbol><symbol id="mx" viewBox="0 0 48 48"><path fill="currentColor" fill-rule="evenodd" d="M24.24 34.89c-2.16 0-3.17-.32-4.91-1.58-1.1 1.42-4.6 2.53-4.75.63 0-1.42-.31-2.62-.67-3.94-.43-1.62-.91-3.42-.91-6.03 0-6.23 5.12-10.92 11.18-10.92A10.9 10.9 0 0 1 35 24.03a10.85 10.85 0 0 1-10.76 10.86Zm.09-16.45c-2.95-.16-5.26 1.89-5.77 5.09-.42 2.65.33 5.88.96 6.05.31.07 1.07-.55 1.55-1.02a5.4 5.4 0 0 0 2.67.95 5.6 5.6 0 0 0 5.88-5.24 5.6 5.6 0 0 0-5.3-5.83Z"/></symbol><symbol id="ph" viewBox="0 0 48 48"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M19.2 15h-3.6c-.9 0-1.6.7-1.6 1.6C14 26.2 21.8 34 31.4 34c.9 0 1.6-.7 1.6-1.6v-3.6l-4.6-1.8-2.2 2.2a12.2 12.2 0 0 1-5.4-5.4l2.2-2.2Z"/></symbol></svg>`);
const ext = 'target="_blank" rel="noopener"';
document.querySelectorAll("[data-cg]").forEach(el => {
  el.className = "cg";
  el.innerHTML = `<a class="tel" href="${LINKS.tel}">${LINKS.telText}</a><span class="sep t"></span>`
    + `<a class="ic" href="${LINKS.tg}" ${ext} aria-label="Telegram"><svg><use href="#tg"/></svg></a>`
    + `<a class="ic" href="${LINKS.mx}" ${ext} aria-label="MAX"><svg><use href="#mx"/></svg></a>`
    + `<a class="ic wa" href="${LINKS.wa}" ${ext} aria-label="WhatsApp"><svg><use href="#wa"/></svg></a>`;
});
document.querySelectorAll("[data-start]").forEach(a => { a.href = tg(a.dataset.start); a.target = "_blank"; a.rel = "noopener"; });

/* типограф: предлоги и союзы не висят в конце строки */
(function(){
  const re = /(^|[\s(«])(в|во|и|к|ко|с|со|о|об|от|у|а|я|на|до|по|за|из|не|ни|но|для|без|или|как|что|при|про|под|над|это)\s+/gi;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("script,style,textarea") ? 2 : 1 });
  const ns = []; while (w.nextNode()) ns.push(w.currentNode);
  ns.forEach(n => { n.nodeValue = n.nodeValue.replace(re, "$1$2 ").replace(re, "$1$2 ").replace(/\s+([—–])\s/g, " $1 "); });
})();
const nb = s => s.replace(/(^|\s)(в|и|к|с|о|у|а|на|до|по|за|из|не|для|или|как|что)\s/gi, "$1$2 ").replace(/\s—\s/g, " — ").replace(/(\d)\s/g, "$1\u00A0");

/* меню */
const dr = document.getElementById("drawer");
document.querySelectorAll(".burger").forEach(b => b.onclick = () => dr.classList.add("on"));
dr.querySelector(".x").onclick = () => dr.classList.remove("on");
dr.querySelectorAll("a.m").forEach(a => a.addEventListener("click", () => dr.classList.remove("on")));

/* появление */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));

/* окно «Напишите Полине»: вопрос → копия в буфер → Telegram-бот, раздел «разбор» */
const TOPICS = ["Оферта и возвраты", "Команда и NDA", "Реклама", "Персональные данные", "Товарный знак"];
function mountChat(el, opts = {}){
  el.classList.add("chat");
  el.innerHTML = `<div class="ch"><img src="assets/avatar.jpg" alt=""><span><b>Полина Шумилова</b><small><span class="dot live-dot"></span>на связи</small></span><span class="free">${opts.free || "бесплатно · 20 минут"}</span></div>
    <div class="feed"></div>
    <div class="chips">${TOPICS.map(t => `<button type="button">${t}</button>`).join("")}</div>
    <form><textarea rows="1" placeholder="Опишите ваш запрос…" aria-label="Ваш запрос"></textarea><button class="send" aria-label="Отправить">↑</button></form>`;
  const feed = el.querySelector(".feed"), ta = el.querySelector("textarea"), form = el.querySelector("form"), chips = el.querySelector(".chips");
  const msg = (html, me) => { const m = document.createElement("div"); m.className = "m" + (me ? " me" : ""); m.innerHTML = html; feed.append(m); feed.scrollTop = feed.scrollHeight; return m; };
  async function polina(html, ms = 1100){ const t = document.createElement("div"); t.className = "typing"; t.innerHTML = "<span></span><span></span><span></span>"; feed.append(t); feed.scrollTop = feed.scrollHeight; await wait(ms); t.remove(); return msg(html); }
  let started = false;
  el.start = async () => { if (started) return; started = true; await polina(nb(opts.hello || "Здравствуйте! Опишите ваш запрос — на бесплатной консультации разберём ситуацию, найдём уязвимые места и составим план, как обезопасить проект."), opts.delay ?? 900); };
  chips.querySelectorAll("button").forEach(b => b.onclick = () => { b.classList.toggle("on"); const on = [...chips.querySelectorAll(".on")].map(x => x.textContent); ta.value = on.length ? on.join(", ") + ": " : ""; ta.focus(); grow(); });
  const grow = () => { ta.style.height = "36px"; ta.style.height = Math.min(120, ta.scrollHeight) + "px"; };
  ta.addEventListener("input", grow);
  ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener("submit", async e => {
    e.preventDefault(); const q = ta.value.trim(); if (!q) { ta.focus(); return; }
    el.start(); msg(q.replace(/</g, "&lt;"), true); ta.value = ""; grow(); chips.querySelectorAll(".on").forEach(x => x.classList.remove("on"));
    let copied = false; try { await navigator.clipboard.writeText(q); copied = true; } catch (_) {}
    await polina(nb("Спасибо, вижу ваш вопрос. Откройте Telegram — там запишу вас на консультацию и отвечу лично.") + (copied ? "<br>" + nb("Текст уже скопирован, просто вставьте его в чат.") : "") + `<br><a class="btn s" href="${tg("razbor")}" ${ext}>Открыть Telegram<i>↗</i></a>`, 1300);
  });
  if (opts.autostart) { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { el.start(); o.disconnect(); } }, { threshold: .4 }); o.observe(el); }
  return el;
}

/* плавающее приглашение: появляется, когда первый экран ушёл */
function mountFab(hero){
  const fab = document.createElement("div"); fab.className = "fab";
  fab.innerHTML = `<div></div><button class="go" type="button"><img src="assets/avatar.jpg" alt="">Задать вопрос Полине</button>`;
  document.body.append(fab);
  const c = mountChat(fab.firstElementChild, { delay: 500 });
  fab.querySelector(".go").onclick = () => { fab.classList.toggle("open"); if (fab.classList.contains("open")) { c.start(); setTimeout(() => c.querySelector("textarea").focus({ preventScroll: true }), 400); } };
  new IntersectionObserver(es => { const off = !es[0].isIntersecting; fab.classList.toggle("show", off); if (!off) fab.classList.remove("open"); }, { threshold: 0 }).observe(hero);
}
