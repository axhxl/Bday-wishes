/* ===== Birthday Wishes Website Logic ===== */

(() => {
  const introScreen = document.getElementById("intro");
  const cardScreen = document.getElementById("card-screen");
  const wishForm = document.getElementById("wish-form");
  const quickLink = document.getElementById("quick-link");

  const nameInput = document.getElementById("name");
  const fromInput = document.getElementById("from");
  const messageInput = document.getElementById("message");

  // Display elements
  const displayName = document.getElementById("display-name");
  const insideName = document.getElementById("inside-name");
  const insideMessage = document.getElementById("inside-message");
  const displayFrom = document.getElementById("display-from");
  const insideTitle = document.getElementById("inside-title");

  // Buttons
  const backBtn = document.getElementById("back-btn");
  const closeCardBtn = document.getElementById("close-card");
  const downloadBtn = document.getElementById("download-btn");
  const shareBtn = document.getElementById("share-btn");
  const confettiBtn = document.getElementById("confetti-btn");
  const greetingCard = document.getElementById("greeting-card");

  // --- Quick example ---
  quickLink.addEventListener("click", (e) => {
    e.preventDefault();
    nameInput.value = "Aarav";
    fromInput.value = "Your best friend";
    messageInput.value =
      "Wishing you a year full of joy, laughter, adventure, and all the cake you can eat! 🎂🎉";
  });

  // --- Create card ---
  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim() || "Friend";
    const from = fromInput.value.trim() || "Someone who cares";
    const message = messageInput.value.trim() || "Have a wonderful birthday!";

    // Fill the card
    displayName.textContent = name;
    insideName.textContent = name;
    insideMessage.textContent = message;
    displayFrom.textContent = from;
    insideTitle.textContent = `Happy Birthday, ${name}!`;

    // Show card screen
    introScreen.classList.remove("active");
    cardScreen.classList.add("add-active");
    cardScreen.classList.add("active");

    // Fire confetti once on reveal
    fireConfetti(120);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // --- Navigate back ---
  backBtn.addEventListener("click", () => {
    closeCard();
    cardScreen.classList.remove("active");
    introScreen.classList.add("active");
  });

  // --- Open / close card ---
  greetingCard.addEventListener("click", (e) => {
    // Only open when clicking the front, not inner buttons
    if (e.target.closest("#close-card") || e.target.closest(".btn-action")) return;

    const isOpened = greetingCard.classList.contains("opened");

    if (!isOpened) {
      greetingCard.classList.add("opened");
      fireConfetti(150);
    }
  });

  closeCardBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeCard();
  });

  function closeCard() {
    greetingCard.classList.remove("opened");
  }

  // --- Actions ---
  downloadBtn.addEventListener("click", () => {
    alert(
      "Tip: Take a screenshot of your card to save/share it! (Full image export is coming soon.)"
    );
  });

  shareBtn.addEventListener("click", async () => {
    const name = nameInput.value.trim() || "Friend";
    const from = fromInput.value.trim() || "Someone";
    const message = messageInput.value.trim() || "Have a wonderful birthday!";

    const text = `🎂 Happy Birthday, ${name}!\n\n"${message}"\n\n— ${from}\n\nSent with ❤️ from Birthday Wishes`;

    if (navigator.share) {
      try {
        await navigator.share({ title: `Happy Birthday, ${name}!`, text });
        return;
      } catch (err) {
        // User cancelled or share not supported
      }
    }

    // Fallback: copy to clipboard
    try {
      await navigator.clipboard.writeText(text);
      alert("Birthday wish copied to clipboard! Paste it anywhere to share.");
    } catch (err) {
      alert("Copy not supported here. Please copy the text manually:\n\n" + text);
    }
  });

  confettiBtn.addEventListener("click", () => {
    fireConfetti(180);
  });

  // ===== Confetti system =====
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const colors = [
    "#ec4899", "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981", "#ef4444", "#f472b6", "#a78bfa"
  ];

  function randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  function fireConfetti(count = 100) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: cx,
        y: cy,
        vx: randomRange(-6, 6),
        vy: randomRange(-12, -4),
        size: randomRange(4, 9),
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: randomRange(0, 360),
        rotationSpeed: randomRange(-10, 10),
        life: 100,
        decay: randomRange(1, 3),
        shape: Math.random() > 0.5 ? "square" : "circle"
      });
    }

    if (!animationId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.4; // gravity
      p.vx *= 0.96; // air resistance
      p.rotation += p.rotationSpeed;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      alive = true;
      const alpha = p.life / 100;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;

      if (p.shape === "square") {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    if (alive && particles.length > 0) {
      animationId = requestAnimationFrame(animateConfetti);
    } else {
      animationId = null;
      particles = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
})();
