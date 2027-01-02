/* ===== EDIT YOUR WORDS HERE ===== */
const CONFIG = {
  validNames: ["Prarthana", "prarthana", "PRARTHANA",
    "captincool", "captaincool", "captain cool", "Captaincool", "Captain cool", "Captain Cool", "CAPTAINCOOL", "CAPTAIN COOL"],
  photoNow: "current.jpg",
  photoChild: "childhood.jpg",
  letter: [
    "Dear Prarthana,",
    "Happy birthday! I made you take all those silly tests just to reach this page, so now you have to read something serious. No skipping.",
    "We started out as just classmates. No shared surname, no shared home, no blood. Just the same classroom, and a friendship that kept growing until calling you my friend wasn't enough. Somewhere along the way you became my sister.",
    "I don't say this often, probably because it's much easier to tease you: I'm really glad it was you. Family is usually something we're born into. You're family I got lucky enough to find.",
    "I didn't know you when you were that tiny serious-faced cutie, but I'm proud of the person she grew into. Even on the days I act like you're the most annoying person on earth, I'm on your side. That isn't going to change.",
    "I hope this year is gentle with you, that the things you're quietly wishing for find their way to you, and that you never doubt how much you matter to me.",
    "Happy birthday. I love you (don't make me repeat it).",
    "Always yours 🤎"
  ],
  christmas: [
    "Yesterday was Christmas, a day that is favourite and special for everyone, with its lights, cakes, gifts and happy faces.",
    "But for me, the really special day is today, because it's your birthday. 🎂",
    "Christmas comes to the whole world, but today celebrates someone who means so much to my world: you, my sister. So the lights can stay on a little longer, because my favourite celebration is this one. 🤎"
  ],
  manglish: "Ee kunju vaavaye kando? Aa nottam kandaal ariyaam, pande valiya gauravakkaari aayirunnu 😄 Ninte kuttikkaalam njan kandittilla, pakshe ippo nee ente swantham sister aanu. Ethra vazhakkittaalum, ethra kaliyaakkiyaalum, njan ninte koode thanne undaakum. Nee eppozhum ingane chirichu santhoshamaayi irikkanam. Happy Birthday, ente sister! 🤎",
  closing: "I hope u liked it! Eniku ithu aakkaan athyavashyam nalla menakked eduthu, but at last it's all worth it, cause it will make my sister's birthday special. 🤎",
  signature: "Made by your brobot 🤖",
  wishes: [
    ["🌸", "Wish #1", "May your smile stay this bright all year."],
    ["🌟", "Wish #2", "May every dream you're working on come closer."],
    ["🍫", "Wish #3", "Unlimited chocolate, zero people asking for a bite. (Except me.)"],
    ["😴", "Wish #4", "Long naps, good food and no one waking you up."]
  ],
  finalMessage: "You are loved today, tomorrow and on every ordinary day in between. You're my sister, today and always. Stay the same Prarthana. 🎂🤎"
};

/* ===== HELPERS ===== */
const stage = document.getElementById("stage");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let current = 0;

function render(html) {
  stage.innerHTML = `<section class="page">${html}</section>`;
  stage.scrollTop = 0;
}
const $ = s => stage.querySelector(s);

/* The page number lives only in memory and only moves forward by one,
   so the sequence can't be skipped from the address bar or a refresh. */
let moving = false;
function next() {
  if (moving) return;
  moving = true;
  stage.firstElementChild.classList.add("out");
  setTimeout(() => { moving = false; pages[++current](); visit.page = pages[current].name; sendVisit(); }, 400);
}
const onNext = () => $("#next").addEventListener("click", next);
const nextBtn = label => `<button class="btn" id="next">${label}</button>`;

/* ===== BACKGROUND + CONFETTI ===== */
const sky = document.getElementById("sky");
["🤎","🌼","✨","🪷","🏵️","💛","🍂","🌸"].forEach((e, i) => {
  for (let j = 0; j < 3; j++) {
    const s = document.createElement("span");
    s.textContent = e;
    s.style.cssText = `left:${(i * 12.5 + j * 31) % 96}%;font-size:${14 + Math.random() * 18}px;animation-duration:${10 + Math.random() * 12}s;animation-delay:-${Math.random() * 20}s`;
    sky.appendChild(s);
  }
});

const cv = document.getElementById("confetti"), ctx = cv.getContext("2d");
let bits = [], running = false;
function burst(n = 120, x = innerWidth / 2, y = innerHeight * .4) {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight;
  const colors = ["#a8432f","#d4a03c","#6b2d1f","#fffaf0","#c9702f","#7d8c4a"];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 9;
    bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, s: 5 + Math.random() * 7, r: Math.random() * 6, c: colors[i % 6], life: 130 });
  }
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  bits = bits.filter(p => p.life-- > 0 && p.y < cv.height + 20);
  for (const p of bits) {
    p.vy += .22; p.vx *= .98; p.vy *= .98; p.x += p.vx; p.y += p.vy; p.r += .2;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
    ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2 * Math.abs(Math.cos(p.r)) + 2);
    ctx.restore();
  }
  if (bits.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, cv.width, cv.height); }
}

/* ===== PAGES, in order ===== */
function welcome() {
  render(`<div class="big">🎂</div><h1>HAPPY BIRTHDAY SISTER!</h1>
    <p>Something special is waiting for you… but you have to earn it 😌</p>${nextBtn("VIEW NEXT PAGE")}
    <p class="notice">This site keeps a simple visit log.</p>`);
  onNext(); burst(90);
}

function realSister() {
  render(`<div class="card"><p class="tag">Identity check 1</p><div class="big">🧐</div>
    <h2>Are u my real sister?</h2>
    <div class="row"><button class="btn" data-a="yes">Yes, 100% real! 💁‍♀️</button>
    <button class="btn" data-a="duh">Obviously, who else? 😎</button>
    <button class="btn alt" data-a="no">Hmm… let me think 🤔</button></div>
    <p class="msg" id="m"></p><div id="go" hidden>${nextBtn("Prove it →")}</div></div>`);
  stage.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => {
    const a = b.dataset.a;
    $("#m").textContent = a === "no" ? "Think faster! Your cake is at risk 🍰 Try again."
      : a === "yes" ? "Hmm, confident. I like it. 😏" : "Okay, attitude matches. Very suspicious sister behaviour ✅";
    $("#go").hidden = a === "no";
    if (a !== "no") burst(50);
  }));
  onNext();
}

function nameCheck() {
  render(`<div class="card"><p class="tag">Identity check 2</p><div class="big" id="icon">🪪</div>
    <h2>What is ur name?</h2>
    <form id="f" class="page" novalidate><input id="n" aria-label="Your name" placeholder="Type your name" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
    <button class="btn">Verify 🔍</button></form>
    <p class="msg" id="m"></p><div id="go" hidden>${nextBtn("Continue →")}</div></div>`);
  const errors = ["Nice try, stranger 🕵️‍♀️ Try again!", "Did you just forget your own name?! 😂", "Security alert 🚨 Fake sister suspected. One more go."];
  let tries = 0;
  $("#f").addEventListener("submit", e => {
    e.preventDefault();
    const input = $("#n"), value = input.value.trim();   // ignores stray spaces from phone keyboards
    if (["god", "GOD", "God"].includes(value)) { input.value = ""; openAdmin(); return; }
    if (value) { visit.name = value; sendVisit(); }
    if (CONFIG.validNames.includes(value)) {
      input.className = "good"; $("#f").hidden = true;
      $("#icon").outerHTML = `<div class="tick">✓</div>`;
      $("#m").textContent = "Verified! Welcome, the one and only Prarthana 👑";
      $("#go").hidden = false; burst();
    } else {
      input.className = ""; void input.offsetWidth; input.className = "bad";
      $("#m").textContent = value ? errors[tries++ % errors.length] : "Type something first, madam 🙄";
      input.select();
    }
  });
  onNext();
}

function twoStep() {
  render(`<div class="card"><p class="tag">Top secret 🔐</p><h2>2 STEP VERIFICATION REQUIRED!</h2>
    <div class="scanner">🛡️</div><div class="bar"><i id="fill"></i></div><p class="log" id="log" role="status">Starting secret scan…</p>
    <div id="go" hidden>${nextBtn("Start Step 2 📸")}</div></div>`);
  const steps = [[20,"Scanning cuteness level…"],[45,"Checking drama history… 📂 very large file"],[70,"Counting snacks you stole…"],[90,"Matching with childhood records…"],[100,"Step 1 passed ✅ One final proof needed: your baby face."]];
  const log = $("#log"), fill = $("#fill"), go = $("#go");
  steps.forEach(([pct, text], i) => setTimeout(() => {
    fill.style.width = pct + "%"; log.textContent = text;
    if (i === steps.length - 1) go.hidden = false;
  }, 700 + i * 1000));
  onNext();
}

const popup = document.getElementById("popup");
let noCount = 0;
const noLines = ["That cutie is definitely you. The evidence is right there 👆", "Pressing NO again won't change your baby face 😂", "The cuteness police have rejected your answer 🚓"];
document.getElementById("popClose").addEventListener("click", () => {
  popup.hidden = true; stage.inert = false; $("#no")?.focus();
});

function childPhoto() {
  render(`<div class="card"><p class="tag">Final verification</p>
    <figure class="frame kid"><img src="${CONFIG.photoChild}" alt="Childhood photo of Prarthana"><figcaption>Exhibit A 🔎</figcaption></figure>
    <h2>IS THIS CUTIEEE U?</h2>
    <div class="row" id="choices"><button class="btn" id="yes">YES</button><button class="btn alt" id="no">NO</button></div>
    <p class="msg" id="m" hidden></p><div id="go" hidden>${nextBtn("Open my surprise 🎁")}</div></div>`);
  $("#yes").addEventListener("click", () => {
    $("#choices").hidden = true;
    $("#m").hidden = false;
    $("#m").textContent = "✅ VERIFIED! Cutie confirmed. (What happened after that, we don't discuss 😜)";
    $("#go").hidden = false; burst(180);
  });
  $("#no").addEventListener("click", () => {
    document.getElementById("popText").textContent = noLines[noCount++ % noLines.length];
    popup.hidden = false; stage.inert = true; document.getElementById("popClose").focus();
  });
  onNext();
}

function message() {
  render(`<p class="tag">Access granted 🔓</p><h2>Happy Birthday, Prarthana 🤎</h2>
    <figure class="frame hero"><img src="${CONFIG.photoNow}" alt="Prarthana smiling, holding a red rose"><figcaption>The birthday girl 🌹</figcaption></figure>
    <p>Today the whole website is yours. No sharing, no arguments.</p>${nextBtn("See how you've grown →")}`);
  onNext(); burst(160);
}

function thenNow() {
  render(`<h2>Then &amp; Now ✨</h2><div class="duo">
    <figure class="frame"><img src="${CONFIG.photoChild}" alt="Prarthana as a child"><figcaption>Tiny boss 👶</figcaption></figure>
    <figure class="frame"><img src="${CONFIG.photoNow}" alt="Prarthana today"><figcaption>Still the boss 👑</figcaption></figure></div>
    <p>Same eyes. Same attitude. Slightly bigger snack budget.</p>${nextBtn("There's a letter for you 💌")}`);
  onNext();
}

function letter() {
  render(`<h2 id="h">A letter, just for you</h2><button class="envelope" id="env" aria-label="Open the letter">💌</button><p id="hint">Tap the envelope to open it</p>
    <div class="letter" id="l" tabindex="0" hidden>${CONFIG.letter.map(p => `<p>${p}</p>`).join("")}</div>
    <div id="go" hidden>${nextBtn("One more for you 🎄")}</div>`);
  $("#env").addEventListener("click", () => {
    $("#env").hidden = $("#hint").hidden = true;
    $("#l").hidden = $("#go").hidden = false; burst(70);
  });
  onNext();
}

function christmas() {
  render(`<div class="card xmas"><div class="big">🎄</div><h2>My favourite day</h2>
    <div class="duo">
    <figure class="frame"><img src="${CONFIG.photoChild}" alt="Childhood photo of Prarthana"></figure>
    <figure class="frame"><img src="${CONFIG.photoNow}" alt="Prarthana today"></figure></div>
    ${CONFIG.christmas.map(p => `<p>${p}</p>`).join("")}${nextBtn("One more 👶")}</div>`);
  onNext(); burst(90);
}

function babyNote() {
  render(`<div class="card"><h2>Ente kunju sister 👶</h2>
    <figure class="frame kid note"><img src="${CONFIG.photoChild}" alt="Childhood photo of Prarthana"></figure>
    <p>${CONFIG.manglish}</p>${nextBtn("Make some wishes 🌠")}</div>`);
  onNext(); burst(70);
}

function wishes() {
  render(`<h2>Pick up your birthday wishes 🎀</h2><p id="hint">Open all four cards</p>
    <div class="grid">${CONFIG.wishes.map(([e, t], i) => `<button class="flip" data-i="${i}"><b>${e}</b>${t}</button>`).join("")}</div>
    <div id="go" hidden>${nextBtn("One last surprise… 🤫")}</div>`);
  stage.querySelectorAll(".flip").forEach(c => c.addEventListener("click", () => {
    if (c.classList.contains("open")) return;
    c.classList.add("open"); c.textContent = CONFIG.wishes[c.dataset.i][2];
    if (stage.querySelectorAll(".flip.open").length === CONFIG.wishes.length) { $("#go").hidden = false; $("#hint").hidden = true; burst(90); }
  }));
  onNext();
}

function cake() {
  render(`<h2>Make a wish, Prarthana 🕯️</h2><p id="m">Close your eyes, wish, then tap each flame to blow it out</p>
    <div class="cake" id="cake"><div class="candles">${[1,2,3,4,5].map(i => `<button class="candle" aria-label="Blow out candle ${i}"></button>`).join("")}</div>
    <div class="tier one"></div><div class="tier two"></div></div>
    <button class="gift" id="gift" aria-label="Open your gift" hidden>🎁</button>`);
  stage.querySelectorAll(".candle").forEach(c => c.addEventListener("click", () => {
    c.classList.add("off");
    if (stage.querySelectorAll(".candle:not(.off)").length === 0 && $("#gift").hidden) {
      $("#m").textContent = "Yayyy! 🎉 Now tap your gift"; $("#gift").hidden = false; burst(150);
    }
  }));
  $("#gift").addEventListener("click", next);
}

function finale() {
  render(`<div class="card"><p class="tag">Your gift: a never-ending hug coupon 🤗</p>
    <figure class="frame hero last"><img src="${CONFIG.photoNow}" alt="Prarthana"></figure>
    <h2>Happy Birthday, my dear sister!</h2><p>${CONFIG.finalMessage}</p>
    <div class="row"><button class="btn" id="more">More confetti 🎊</button><button class="btn alt" id="next">One last thing 👉</button></div></div>`);
  const fireworks = () => [0, 350, 700, 1100].forEach(t => setTimeout(() => burst(90, innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .35)), t));
  fireworks();
  $("#more").addEventListener("click", fireworks);
  onNext();
}

function theEnd() {
  render(`<div class="card"><div class="big">🤖</div><h2>Before you go…</h2>
    <p class="closing">${CONFIG.closing}</p><p class="sign">${CONFIG.signature}</p>
    <button class="btn" id="again">Replay 🔁</button></div>`);
  burst(160);
  $("#again").addEventListener("click", () => { current = -1; noCount = 0; next(); });
}

const pages = [welcome, realSister, nameCheck, twoStep, childPhoto, message, thenNow, letter, christmas, babyNote, wishes, cake, finale, theEnd];
pages[0]();
