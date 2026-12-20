// ELEMENTS

const loader = document.getElementById("loader");
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");


// LOADER

window.addEventListener("load", () => {
  setTimeout(() => {
    if (loader) loader.classList.add("hidden");
  }, 900);
});


// HERO ANIMATION

function playHeroAnimation() {
  const hero = document.querySelector(".hero");

  if (!hero) return;

  hero.animate(
    [
      {
        opacity: 0,
        transform: "translateY(35px) scale(0.97)"
      },
      {
        opacity: 1,
        transform: "translateY(0) scale(1)"
      }
    ],
    {
      duration: 1600,
      easing: "cubic-bezier(.2,.8,.2,1)",
      fill: "forwards"
    }
  );
}


// OPEN ENVELOPE

if (openBtn && envelope && intro && mainContent) {

  openBtn.addEventListener("click", () => {

    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");
    openBtn.disabled = true;

    setTimeout(() => {

      intro.classList.add("hide");
      mainContent.classList.add("visible");

      requestAnimationFrame(() => {
        playHeroAnimation();
      });

      // GOLDEN RINGS INTRO (IF PRESENT)

      const ringHandsIntro =
        document.getElementById("ringHandsIntro");

      if (ringHandsIntro) {
        ringHandsIntro.classList.add("play");

        setTimeout(() => {
          ringHandsIntro.style.display = "none";
        }, 4800);
      }

      setTimeout(() => {
        intro.style.display = "none";
      }, 1300);

    }, 1800);

  });

}


// WEDDING COUNTDOWN

const weddingDate = new Date(
  "2027-04-25T11:10:00+05:30"
).getTime();

function updateCountdown() {

  const countdown = document.getElementById("countdown");

  if (!countdown) return;

  const now = Date.now();
  const distance = weddingDate - now;

  if (distance <= 0) {

    countdown.innerHTML =
      '<p class="countdown-finished">The day has arrived!</p>';

    clearInterval(countdownTimer);
    return;
  }

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (distance / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (distance / 1000) % 60
  );

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (daysElement) daysElement.textContent =
    String(days).padStart(3, "0");

  if (hoursElement) hoursElement.textContent =
    String(hours).padStart(2, "0");

  if (minutesElement) minutesElement.textContent =
    String(minutes).padStart(2, "0");

  if (secondsElement) secondsElement.textContent =
    String(seconds).padStart(2, "0");

}

updateCountdown();

const countdownTimer = setInterval(updateCountdown, 1000);


// GOLDEN FLOWER PETAL ANIMATION

const canvas = document.getElementById("particles");
const ctx = canvas ? canvas.getContext("2d") : null;

let flowers = [];

function resizeCanvas() {

  if (!canvas || !ctx) return;

  const dpr = Math.min(
    window.devicePixelRatio || 1,
    2
  );

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();


class Flower {

  constructor() {
    this.reset();
    this.y = Math.random() * window.innerHeight;
  }

  reset() {

    this.x = Math.random() * window.innerWidth;
    this.y = -30;
    this.size = Math.random() * 2 + 2;
    this.speed = Math.random() * 0.8 + 0.35;
    this.rotation = Math.random() * Math.PI * 2;

    this.rotationSpeed =
      (Math.random() - 0.5) * 0.025;

    this.swing = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.45 + 0.4;
    this.phase = Math.random() * Math.PI * 2;

  }

  update() {

    this.y += this.speed;

    this.x += Math.sin(
      this.y * 0.012 + this.phase
    ) * this.swing * 0.5;

    this.rotation += this.rotationSpeed;

    if (this.y > window.innerHeight + 30) {
      this.reset();
    }

  }

  draw() {

    if (!ctx) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;

    const petalCount = 5;

    for (let i = 0; i < petalCount; i++) {

      ctx.rotate((Math.PI * 2) / petalCount);

      const gradient = ctx.createLinearGradient(
        0,
        -this.size,
        0,
        -this.size * 2
      );

      gradient.addColorStop(0, "#fff0bd");
      gradient.addColorStop(1, "#bd8737");

      ctx.fillStyle = gradient;
      ctx.beginPath();

      ctx.ellipse(
        0,
        -this.size,
        this.size * 0.55,
        this.size * 1.2,
        0,
        0,
        Math.PI * 2
      );

      ctx.fill();

    }

    ctx.beginPath();
    ctx.arc(0, 0, this.size * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = "#fff0bd";
    ctx.fill();

    ctx.restore();

  }

}


// CREATE FLOWERS

if (ctx) {

  for (let i = 0; i < 28; i++) {
    const flower = new Flower();
    flower.y = Math.random() * window.innerHeight;
    flowers.push(flower);
  }

}


// ANIMATION LOOP

function animateFlowers() {

  if (!ctx) return;

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  flowers.forEach(flower => {
    flower.update();
    flower.draw();
  });

  requestAnimationFrame(animateFlowers);

}

if (ctx) animateFlowers();


// SCROLL REVEAL

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.animate(
        [
          {
            opacity: 0,
            transform: "translateY(35px)"
          },
          {
            opacity: 1,
            transform: "translateY(0)"
          }
        ],
        {
          duration: 1200,
          easing: "ease-out",
          fill: "both"
        }
      );

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

sections.forEach(section => {

  if (!section.classList.contains("hero")) {
    observer.observe(section);
  }

});


// BUTTERFLY AND WEDDING CARD REVEAL

const detailsSection = document.querySelector(".details");

if (detailsSection) {

  const detailsObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        detailsSection.classList.add("revealed");

        detailsObserver.unobserve(detailsSection);

      }

    });

  }, {
    threshold: 0.25
  });

  detailsObserver.observe(detailsSection);

}