// Reusable quiz + reveal components for lessons.
// Quiz markup:   <div class="quiz-q" data-answer="b"><p class="prompt">…</p>
//                  <button data-choice="a">…</button> … <p class="why">…</p></div>
// Score target:  <p id="quiz-score"></p>
// Reveal markup: <div class="reveal"><button class="reveal-btn">Show answer</button>
//                  <div class="reveal-body">…</div></div>
(function () {
  const questions = document.querySelectorAll(".quiz-q");
  let answered = 0, correct = 0;
  const score = document.getElementById("quiz-score");

  questions.forEach((q) => {
    const answer = q.dataset.answer;
    q.querySelectorAll("button[data-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (q.classList.contains("done")) return;
        q.classList.add("done");
        answered++;
        const isRight = btn.dataset.choice === answer;
        if (isRight) correct++;
        btn.classList.add(isRight ? "right" : "wrong");
        q.querySelector(`button[data-choice="${answer}"]`).classList.add("right");
        q.querySelectorAll("button[data-choice]").forEach((b) => (b.disabled = true));
        if (score && answered === questions.length) {
          score.textContent = `You got ${correct} of ${questions.length}. ` +
            (correct === questions.length
              ? "Solid. Try the recall question below tomorrow without looking."
              : "Re-read the explanations above, then try the recall question below.");
        }
      });
    });
  });

  document.querySelectorAll(".reveal").forEach((r) => {
    const btn = r.querySelector(".reveal-btn");
    btn.addEventListener("click", () => {
      r.classList.toggle("open");
      btn.textContent = r.classList.contains("open") ? "Hide answer" : "Show answer";
    });
  });
})();
