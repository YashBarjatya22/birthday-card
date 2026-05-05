const herName = "Khushi";

const intro = document.getElementById("intro");
const typingLine = document.getElementById("typingLine");
const startJourneyBtn = document.getElementById("startJourney");
const journey = document.getElementById("journey");
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");
const voiceMessage = document.getElementById("voiceMessage");
const playVoiceBtn = document.getElementById("playVoice");
const cursorGlow = document.getElementById("cursorGlow");
const sparkleField = document.getElementById("sparkleField");
const surpriseBtn = document.getElementById("unlockSurprise");
const surpriseMessage = document.getElementById("surpriseMessage");
const surpriseTyping = document.getElementById("surpriseTyping");
const surpriseQuiz = document.getElementById("surpriseQuiz");
const quizOptions = document.querySelectorAll(".quiz-option");
const celebrateBtn = document.getElementById("celebrateBtn");
const finalMessage = document.getElementById("finalMessage");
const reasonCards = document.querySelectorAll(".reason-card");
const reveals = document.querySelectorAll(".reveal");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");
const wishVideo = document.getElementById("wishVideo");
const memoryVideo = document.getElementById("memoryVideo");
const danceVideo = document.getElementById("danceVideo");
const gestureVideo = document.getElementById("gestureVideo");
const polaroids = document.querySelectorAll(".polaroid");

const introText = `Hey ${herName}, this is something I made just for you...`;
const surpriseText = `Khushi, if you are reading this, I hope you can feel every heartbeat behind this page.\n\nYou are twenty-two today, but the light you carry feels timeless. Thank you for being the gentlest part of my days and the strongest reason I keep believing in beautiful things.\n\nNo matter where we are, I want you to remember this: you are deeply loved, endlessly admired, and always celebrated.`;

let musicEnabled = false;
let particleCtx;
let confettiCtx;
let particles = [];
let confettiPieces = [];
let bgWasPlaying = false;

function typeText(element, text, speed = 42, callback) {
  let i = 0;
  element.textContent = "";
  const timer = setInterval(() => {
    element.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(timer);
      if (callback) callback();
    }
  }, speed);
}

function fadeInMusic() {
  if (!bgMusic || !musicEnabled) return;
  bgMusic.volume = 0;
  bgMusic.play().catch(() => {});
  const targetVolume = 0.55;
  const step = 0.03;
  const interval = setInterval(() => {
    if (bgMusic.volume < targetVolume) {
      bgMusic.volume = Math.min(targetVolume, bgMusic.volume + step);
    } else {
      clearInterval(interval);
    }
  }, 140);
}

// Try to autoplay gracefully: many browsers block unmuted autoplay.
// AttemptAutoplay left in place for non-blocking background attempt,
// but primary playback will be triggered when the user clicks Start.
function attemptAutoplay() {
  if (!bgMusic) return;
  bgMusic.loop = true;

  // First try to play unmuted (some browsers may allow autoplay on local files).
  const tryPlay = bgMusic.play();
  if (tryPlay && tryPlay.then) {
    tryPlay.then(() => {
      musicEnabled = true;
      fadeInMusic();
    }).catch(() => {
      // If unmuted play was blocked, try muted autoplay and unmute on first interaction.
      try {
        bgMusic.muted = true;
        bgMusic.play().then(() => {
          // Unmute on first user interaction
          const unmute = () => {
            bgMusic.muted = false;
            musicEnabled = true;
            fadeInMusic();
            document.removeEventListener('click', unmute);
            document.removeEventListener('keydown', unmute);
          };
          document.addEventListener('click', unmute, { once: true });
          document.addEventListener('keydown', unmute, { once: true });
        }).catch(() => {
          // If even muted autoplay fails, wait for user gesture to start music elsewhere
        });
      } catch (e) { /* ignore */ }
    });
  }
}

function toggleMusic() {
  // removed: music toggle UI is no longer present; control via Start button
}

function activateJourney() {
  intro.classList.add("hidden");
  journey.classList.remove("hidden");
  // Start background music now (user gesture from Start button should allow playback)
  if (bgMusic) {
    musicEnabled = true;
    bgMusic.muted = false;
    bgMusic.volume = 0;
    const p = bgMusic.play();
    if (p && p.then) {
      p.then(() => {
        fadeInMusic();
      }).catch(() => {
        // If play fails, attempt to play muted and wait for interaction
        try {
          bgMusic.muted = true;
          bgMusic.play().catch(() => {});
        } catch (e) {}
      });
    } else {
      // older browsers
      fadeInMusic();
    }
  }

  // Make sure first viewport section appears immediately.
  setTimeout(() => {
    reveals.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.85) {
        el.classList.add("visible");
      }
    });
  }, 320);
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.18 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function setupReasonCards() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reasonCards.forEach((card, index) => {
          setTimeout(() => card.classList.add("visible"), index * 180);
        });
      });
    },
    { threshold: 0.25 }
  );

  const reasonsSection = document.getElementById("reasons");
  if (reasonsSection) observer.observe(reasonsSection);
}

function setupParallax() {
  const parallaxTargets = document.querySelectorAll("[data-parallax]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    parallaxTargets.forEach((target) => {
      const speed = Number(target.dataset.parallax) || 0.1;
      target.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
}

function setupSparkles() {
  let spawnDelay = 0;
  window.addEventListener("mousemove", (event) => {
    if (cursorGlow) {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }

    spawnDelay += 1;
    if (spawnDelay % 3 !== 0) return;

    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${event.clientX + (Math.random() * 18 - 9)}px`;
    sparkle.style.top = `${event.clientY + (Math.random() * 18 - 9)}px`;
    sparkleField.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1200);
  });
}

function setupGalleryLightbox() {
  polaroids.forEach((polaroid) => {
    polaroid.addEventListener("click", () => {
      const img = polaroid.querySelector("img");
      if (!img) return;
      lightboxImage.src = img.src;
      lightboxCaption.textContent = polaroid.dataset.caption || "";
      lightbox.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  function close() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }

  closeLightbox.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
}

function setupVideoAudioSync(videoEl) {
  if (!videoEl) return;

  videoEl.addEventListener('play', () => {
    if (bgMusic && !bgMusic.paused) {
      bgWasPlaying = true;
      try { bgMusic.pause(); } catch (e) {}
    } else {
      bgWasPlaying = false;
    }
  });

  videoEl.addEventListener('ended', () => {
    if (bgMusic && (bgWasPlaying || musicEnabled)) {
      musicEnabled = true;
      fadeInMusic();
    }
  });

  videoEl.addEventListener('pause', () => {
    if (videoEl.ended && bgMusic && (bgWasPlaying || musicEnabled)) {
      musicEnabled = true;
      fadeInMusic();
    }
  });
}

function setupVoiceButton() {
  if (!playVoiceBtn || !voiceMessage) return;
  playVoiceBtn.addEventListener("click", () => {
    voiceMessage.play().catch(() => {});
  });
}

function setupSurprise() {
  surpriseBtn.addEventListener("click", () => {
    surpriseQuiz.classList.remove("hidden");
    surpriseBtn.disabled = true;
    surpriseBtn.textContent = "Quiz Time!";
  });

  quizOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const answer = option.dataset.answer;
      if (answer === "4") {
        // Correct answer - show the surprise message
        surpriseQuiz.classList.add("hidden");
        surpriseMessage.classList.remove("hidden");
        typeText(surpriseTyping, surpriseText, 24);
      } else {
        // Wrong answer - show popup
        alert("not this one cutie 😉");
      }
    });
  });
}

function createParticles() {
  const canvas = document.getElementById("particleCanvas");
  particleCtx = canvas.getContext("2d");

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener("resize", resize);

  particles = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2.4 + 0.6,
    vx: (Math.random() - 0.5) * 0.2,
    vy: Math.random() * 0.35 + 0.08,
    alpha: Math.random() * 0.5 + 0.2
  }));

  function animate() {
    particleCtx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > canvas.height + 4) p.y = -6;
      if (p.x > canvas.width + 4) p.x = -6;
      if (p.x < -8) p.x = canvas.width + 6;

      particleCtx.beginPath();
      particleCtx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
      particleCtx.shadowBlur = 14;
      particleCtx.shadowColor = "rgba(255, 255, 255, 0.9)";
      particleCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      particleCtx.fill();
      particleCtx.shadowBlur = 0;
    });
    requestAnimationFrame(animate);
  }

  animate();
}

function setupConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  confettiCtx = canvas.getContext("2d");

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener("resize", resize);

  function launchConfetti() {
    confettiPieces = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      size: Math.random() * 6 + 3,
      speedY: Math.random() * 2.2 + 1.4,
      speedX: (Math.random() - 0.5) * 2,
      tilt: Math.random() * Math.PI,
      color: ["#ff7ba7", "#ffd166", "#a987ff", "#ffffff", "#ffad7b"][Math.floor(Math.random() * 5)]
    }));

    const duration = 2600;
    const start = performance.now();

    function step(now) {
      confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces.forEach((piece) => {
        piece.x += piece.speedX;
        piece.y += piece.speedY;
        piece.tilt += 0.08;

        confettiCtx.save();
        confettiCtx.translate(piece.x, piece.y);
        confettiCtx.rotate(piece.tilt);
        confettiCtx.fillStyle = piece.color;
        confettiCtx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
        confettiCtx.restore();
      });

      if (now - start < duration) {
        requestAnimationFrame(step);
      } else {
        confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(step);
  }

  celebrateBtn.addEventListener("click", () => {
    finalMessage.classList.add("visible");
    launchConfetti();

    // Gentle volume swell for the final moment.
    if (!bgMusic.paused) {
      const initial = bgMusic.volume;
      let t = 0;
      const up = setInterval(() => {
        t += 1;
        bgMusic.volume = Math.min(0.8, initial + t * 0.02);
        if (t >= 9) clearInterval(up);
      }, 110);
    }
  });
}

startJourneyBtn.addEventListener("click", activateJourney);
if (musicToggle) {
  musicToggle.addEventListener("click", toggleMusic);
}

typeText(typingLine, introText, 50);
setupRevealAnimations();
setupReasonCards();
setupParallax();
setupSparkles();
setupGalleryLightbox();
setupVideoAudioSync(wishVideo);
setupVideoAudioSync(memoryVideo);
setupVideoAudioSync(danceVideo);
setupVideoAudioSync(gestureVideo);
setupVoiceButton();
setupSurprise();
createParticles();
setupConfetti();

// Attempt autoplay on load (will gracefully fall back to user interaction if blocked)
window.addEventListener('load', () => {
  attemptAutoplay();
});
