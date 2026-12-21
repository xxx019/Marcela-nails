// ===== CONFIGURAÇÃO =====
var WHATSAPP = "5500000000000";
var MENSAGEM = "Oi Marcela! Vi o seu site e quero agendar um horário.";
// ========================

var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MENSAGEM);
document.querySelectorAll(".wa").forEach(function (a) { a.href = link; a.target = "_blank"; a.rel = "noopener"; });

// faixa de texto
var palavras = ["Anti basic nails club", "Agenda aberta", "Nail art", "Beauty", "Lifestyle"], h = "";
for (var i = 0; i < 2; i++) palavras.forEach(function (t) { h += "<span>" + t + "</span><span>✦</span>"; });
document.getElementById("mq").innerHTML = h + h;

// pétalas caindo
var pet = document.getElementById("petals");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (var p = 0; p < 16; p++) {
    var s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    s.style.setProperty("--rot", (360 + Math.random() * 540) + "deg");
    s.style.animationDuration = (9 + Math.random() * 9) + "s";
    s.style.animationDelay = (-Math.random() * 14) + "s";
    s.style.transform = "scale(" + (0.7 + Math.random() * 0.9) + ")";
    pet.appendChild(s);
  }
}

// menu ganha fundo ao rolar
var nav = document.getElementById("nav");
function onScroll() { nav.classList.toggle("solid", window.scrollY > 40); }
onScroll(); addEventListener("scroll", onScroll, { passive: true });

// aparecer ao rolar
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

// carrossel
var track = document.getElementById("track");
function mover(d) { track.scrollBy({ left: d * (track.querySelector(".card").offsetWidth + 24), behavior: "smooth" }); }
document.getElementById("prev").onclick = function () { mover(-1); };
document.getElementById("next").onclick = function () { mover(1); };
