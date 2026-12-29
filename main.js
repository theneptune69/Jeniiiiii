(function () {
  "use strict";

  const pages = Array.from(document.querySelectorAll(".page"));
  function goTo(idx) {
    pages.forEach((p, i) => p.classList.toggle("active", i === idx));
    try { window.scrollTo(0, 0); } catch {}
  }

  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-go]");
    if (target) goTo(Number(target.getAttribute("data-go")));
  });

  document.getElementById("btn-start").addEventListener("click", () => goTo(1));
  document.getElementById("btn-to-q").addEventListener("click", () => goTo(2));

  // Preguntas emotivas y divertidas
  const questions = [
    {
      q: "¿Qué es lo primero que haremos cuando por fin nos conozcamos en persona?",
      opts: ["Un abrazo eterno", "Ir por comida deliciosa y platicar horas", "Reírnos de todas nuestras pláticas"]
    },
    {
      q: "¿Qué superpoder tienes como mejor amiga?",
      opts: ["Hacerme reír hasta en días malos", "Escuchar con el corazón", "Dar los mejores consejos del mundo"]
    },
    {
      q: "¿Cuál será nuestro plan obligatorio en 2027?",
      opts: ["Más risas sin excusas", "Cumplir metas grandes juntos", "Seguir siendo el mejor equipo"]
    },
    {
      q: "Si nuestra amistad fuera una película, sería...",
      opts: ["Una comedia que nunca aburre", "Un clásico inolvidable", "Una aventura de carretera por el mundo"]
    }
  ];

  let qIndex = 0;
  let answers = [];
  const quizContainer = document.getElementById("quiz-container");
  const quizSummary = document.getElementById("quiz-summary");
  const btnToPromise = document.getElementById("btn-to-promise");
  const btnRetryQuiz = document.getElementById("btn-retry-quiz");

  function renderQuiz() {
    if (qIndex >= questions.length) {
      quizContainer.innerHTML = "";
      quizSummary.hidden = false;
      quizSummary.innerHTML = "<strong>Lo que elegiste:</strong><br>" +
        answers.map((a, i) => `${i + 1}. ${a}`).join("<br>") +
        "<br><br><em>Sea cual sea el orden, me alegra tenerte en mi vida, Jennifer.</em>";
      btnToPromise.hidden = false;
      btnRetryQuiz.hidden = false;
      return;
    }

    quizSummary.hidden = true;
    btnToPromise.hidden = true;
    btnRetryQuiz.hidden = true;

    const item = questions[qIndex];
    quizContainer.innerHTML = `<div class="quiz-q">${item.q}</div><div class="quiz-opts"></div>`;
    const wrap = quizContainer.querySelector(".quiz-opts");
    item.opts.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt";
      b.textContent = opt;
      b.addEventListener("click", () => {
        answers.push(opt);
        qIndex += 1;
        renderQuiz();
      });
      wrap.appendChild(b);
    });
  }
  renderQuiz();

  btnRetryQuiz.addEventListener("click", () => {
    qIndex = 0;
    answers = [];
    renderQuiz();
  });
  btnToPromise.addEventListener("click", () => goTo(3));

  // Botón Sí / No juguetón
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const teaseMsg = document.getElementById("tease-msg");
  const teases = [
    "¡Oye! Piénsalo otra vez...",
    "Ese botón se está encogiendo por algo.",
    "Sabes perfectamente que nos vamos a conocer.",
    "Ya casi desaparece... di que sí."
  ];
  let noClicks = 0;

  btnNo.addEventListener("click", () => {
    noClicks += 1;
    btnNo.style.transform = `scale(${Math.max(0.25, 1 - noClicks * 0.2)})`;
    btnNo.style.opacity = String(Math.max(0, 1 - noClicks * 0.24));
    btnYes.style.transform = `scale(${Math.min(1.65, 1 + noClicks * 0.16)})`;
    teaseMsg.hidden = false;
    teaseMsg.textContent = teases[Math.min(noClicks - 1, teases.length - 1)];
    if (noClicks >= 4) btnNo.style.display = "none";
  });

  btnYes.addEventListener("click", () => goTo(4));

  // Audio en el final
  const btnPlay = document.getElementById("btn-play");
  const audio = document.getElementById("bg-song");
  const status = document.getElementById("audio-status");

  btnPlay.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => {
        btnPlay.textContent = "Pausar canción";
        status.textContent = "Reproduciendo...";
      }).catch(() => {
        status.textContent = "Sube new-year-song.mp3 para escucharla aquí";
      });
    } else {
      audio.pause();
      btnPlay.textContent = "Reproducir canción";
      status.textContent = "En pausa";
    }
  });

  // Reinicio limpio siempre
  document.getElementById("btn-replay").addEventListener("click", () => {
    qIndex = 0;
    answers = [];
    noClicks = 0;
    btnNo.style.display = "";
    btnNo.style.transform = "scale(1)";
    btnNo.style.opacity = "1";
    btnYes.style.transform = "scale(1)";
    teaseMsg.hidden = true;
    renderQuiz();
    goTo(0);
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.location.reload();
  });
})();
