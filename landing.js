document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------------------------------------------------------- */
  /* 1. Page Loader Fade Out
  /* -------------------------------------------------------------------------- */
  const pageLoader = document.querySelector('.page-loader');
  if (pageLoader) {
    window.addEventListener('load', () => {
      pageLoader.style.opacity = '0';
      pageLoader.style.visibility = 'hidden';
    });
    setTimeout(() => {
      pageLoader.style.opacity = '0';
      pageLoader.style.visibility = 'hidden';
    }, 1500);
  }

  /* -------------------------------------------------------------------------- */
  /* 2. Interactive Canvas Cursor Trail
  /* -------------------------------------------------------------------------- */
  const canvas = document.querySelector('.cursor-trail');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.alpha = 1;
        this.decay = Math.random() * 0.025 + 0.015;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = 'rgba(0, 210, 255, ' + this.alpha + ')';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00d2ff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    window.addEventListener('mousemove', (e) => {
      for (let i = 0; i < 2; i++) {
        particles.push(new Particle(e.clientX, e.clientY));
      }
    });

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) {
          particles.splice(i, 1);
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* -------------------------------------------------------------------------- */
  /* 3. Live Online Counter Fluctuation Simulation
  /* -------------------------------------------------------------------------- */
  const liveCountElem = document.querySelector('[data-live-count]');
  if (liveCountElem) {
    let baseCount = parseInt(liveCountElem.textContent, 10) || 247;
    setInterval(() => {
      const delta = Math.floor(Math.random() * 7) - 3;
      baseCount = Math.max(210, Math.min(320, baseCount + delta));
      liveCountElem.textContent = baseCount;
    }, 4000);
  }

  /* -------------------------------------------------------------------------- */
  /* 4. Intersection Observer for Smooth Scroll Reveal Animations
  /* -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('active'));
  }

  /* -------------------------------------------------------------------------- */
  /* 5. Header Background Shift on Scroll
  /* -------------------------------------------------------------------------- */
  const header = document.querySelector('[data-header]');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.style.background = 'rgba(10, 15, 29, 0.92)';
        header.style.backdropFilter = 'blur(12px)';
        header.style.boxShadow = '0 4px 20px rgba(0, 210, 255, 0.08)';
      } else {
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
        header.style.boxShadow = 'none';
      }
    });
  }
});