document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  const profileUpload = document.querySelector("#profileUpload");
  const profilePreview = document.querySelector("#profilePreview");
  const portraitPlaceholder = document.querySelector("#portraitPlaceholder");
  if (profileUpload && profilePreview && portraitPlaceholder) {
    profileUpload.addEventListener("change", () => {
      const file = profileUpload.files?.[0];
      if (!file) return;
      profilePreview.src = URL.createObjectURL(file);
      profilePreview.alt = "Shams profile photo";
      profilePreview.hidden = false;
      portraitPlaceholder.hidden = true;
    });
  }

  const skillButton = document.querySelector("#finishLook");
  const skillName = document.querySelector("#lookName");
  const skillResult = document.querySelector("#lookResult");
  const skillPreview = document.querySelector("#lookPreview");
  if (skillButton && skillName && skillResult) {
    const skills = ["Logic & circuits", "Robotics & coding", "AI fundamentals", "Team collaboration"];
    let scanIndex = 0;
    skillButton.addEventListener("click", () => {
      skillName.textContent = skills[scanIndex];
      skillResult.textContent = `Scanning skill ${scanIndex + 1} / ${skills.length}`;
      skillPreview?.classList.add("look-finished");
      window.setTimeout(() => skillPreview?.classList.remove("look-finished"), 350);
      scanIndex = (scanIndex + 1) % skills.length;
    });
  }

  const storyCards = document.querySelectorAll(".story-card");
  let xp = Number(sessionStorage.getItem("shams-xp") || 0);
  const xpValue = document.querySelector("#xpValue");
  const xpFill = document.querySelector("#xpFill");
  const levelValue = document.querySelector("#levelValue");
  const levelBadge = document.querySelector("#levelBadge");
  const updateXp = () => {
    if (!xpValue || !xpFill) return;
    xpValue.textContent = String(xp);
    xpFill.style.width = `${Math.min(xp, 100)}%`;
    const level = xp >= 100 ? 5 : Math.floor(xp / 20) + 1;
    if (levelValue) levelValue.textContent = String(level);
    if (levelBadge) levelBadge.textContent = xp >= 100 ? "LV. 5 ✦" : `LV. ${level}`;
  };
  updateXp();
  storyCards.forEach(card => {
    const button = card.querySelector(".story-question");
    button?.addEventListener("click", () => {
      const opening = !card.classList.contains("open");
      card.classList.toggle("open", opening);
      button.setAttribute("aria-expanded", String(opening));
      if (opening && !card.dataset.earned) {
        card.dataset.earned = "true";
        xp = Math.min(100, xp + 20);
        sessionStorage.setItem("shams-xp", String(xp));
        updateXp();
      }
    });
  });

  const submitQuiz = document.querySelector("#submitQuiz");
  const quizScore = document.querySelector("#quizScore");
  const quizResult = document.querySelector("#quizResult");
  if (submitQuiz) {
    submitQuiz.addEventListener("click", () => {
      const answers = { q1: "ADA University", q2: "Math", q3: "Codecademy" };
      let score = 0;
      Object.entries(answers).forEach(([name, answer]) => {
        if (document.querySelector(`input[name="${name}"]:checked`)?.value === answer) score++;
      });
      if (quizScore) quizScore.textContent = String(score);
      if (quizResult) {
        quizResult.textContent = score === 3 ? "Perfect! You know me very well." : `You got ${score}/3. Try again for a perfect score!`;
      }
    });
  }

  const gateName = document.querySelector("#gateName");
  const gateA = document.querySelector("#gateA");
  const gateB = document.querySelector("#gateB");
  const gateOptions = document.querySelector("#gateOptions");
  const gateResult = document.querySelector("#gateResult");
  const gateBest = document.querySelector("#gateBest");
  if (gateName && gateA && gateB && gateOptions && gateResult) {
    const gates = ["AND", "OR", "XOR", "NOT"];
    let streak = 0;
    let best = Number(sessionStorage.getItem("shams-gate-best") || 0);
    if (gateBest) gateBest.textContent = String(best);
    const nextChallenge = () => {
      gateName.textContent = gates[Math.floor(Math.random() * gates.length)];
      if (gateName.textContent === "NOT") {
        gateA.textContent = String(Math.floor(Math.random() * 2));
        gateB.textContent = "—";
      } else {
        gateA.textContent = String(Math.floor(Math.random() * 2));
        gateB.textContent = String(Math.floor(Math.random() * 2));
      }
    };
    const calculate = () => {
      const a = Number(gateA.textContent);
      const b = gateB.textContent === "—" ? 0 : Number(gateB.textContent);
      switch (gateName.textContent) {
        case "AND": return a & b;
        case "OR": return a | b;
        case "XOR": return a ^ b;
        default: return a ? 0 : 1;
      }
    };
    gateOptions.addEventListener("click", event => {
      const button = event.target.closest("button[data-output]");
      if (!button) return;
      if (Number(button.dataset.output) === calculate()) {
        streak++;
        gateResult.textContent = streak >= 3 ? "Sparkle badge unlocked! ✦" : `Correct! Streak: ${streak}`;
        best = Math.max(best, streak);
      } else {
        gateResult.textContent = `Not quite — the answer was ${calculate()}.`;
        streak = 0;
      }
      if (gateBest) gateBest.textContent = String(best);
      sessionStorage.setItem("shams-gate-best", String(best));
      nextChallenge();
    });
  }

  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const status = document.querySelector("#contactStatus");
      if (status) status.textContent = "Thanks for your message! This demo form is ready to connect to your email service.";
      contactForm.reset();
    });
  }
});
