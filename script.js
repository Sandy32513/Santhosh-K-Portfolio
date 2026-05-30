'use strict';

function closeMenu() {
  const menu = document.getElementById('mMenu');
  if (menu) menu.classList.remove('open');
}

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const status = document.getElementById('formStatus');

    if (!data.name || !data.email || !data.message) {
      status.textContent = 'Please fill in all required fields.';
      status.style.color = 'var(--warn)';
      return;
    }

    const subject = encodeURIComponent(data.subject || 'Message from ' + data.name);
    const body = encodeURIComponent(data.message + '\n\nFrom: ' + data.name + ' <' + data.email + '>');
    window.location.href = 'mailto:santhosh.k0104@outlook.com?subject=' + subject + '&body=' + body;
    status.textContent = 'Opening your mail app...';
    status.style.color = 'var(--ok)';
    event.target.reset();
  });
}

function triggerResumeDownload(url, fileName) {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

async function verifyResumeFile(url) {
  if (!window.fetch) return true;
  if (window.location.protocol === 'file:') return true;

  try {
    const headResponse = await fetch(url, {
      method: 'HEAD',
      cache: 'no-store'
    });

    if (headResponse.ok) return true;
    if (headResponse.status !== 405) return false;
  } catch {
    return true;
  }

  const rangeResponse = await fetch(url, {
    method: 'GET',
    headers: { Range: 'bytes=0-0' },
    cache: 'no-store'
  });

  return rangeResponse.ok || rangeResponse.status === 206;
}

(function initResumeDownload() {
  const button = document.getElementById('resumeDownload');
  const status = document.getElementById('resumeDownloadStatus');
  if (!button) return;

  const fileName = button.getAttribute('download') || 'Santhosh_K_Resume.pdf';
  const resumeUrl = button.getAttribute('href');

  function setStatus(message, state) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('is-success', state === 'success');
    status.classList.toggle('is-error', state === 'error');
  }

  button.addEventListener('click', async event => {
    event.preventDefault();
    if (button.getAttribute('aria-busy') === 'true') return;

    button.setAttribute('aria-busy', 'true');
    setStatus('Preparing download...', '');

    try {
      const isAvailable = await verifyResumeFile(resumeUrl);
      if (!isAvailable) {
        throw new Error('Resume file was not found.');
      }

      triggerResumeDownload(resumeUrl, fileName);
      setStatus('Download started.', 'success');
    } catch {
      setStatus('Resume file is unavailable right now. Please try again later.', 'error');
    } finally {
      window.setTimeout(() => {
        button.removeAttribute('aria-busy');
      }, 700);
    }
  });
})();

(function initMagneticContactIcons() {
  const icons = document.querySelectorAll('.contact-icon');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!canHover || prefersReducedMotion) return;

  icons.forEach(icon => {
    icon.addEventListener('pointermove', event => {
      const rect = icon.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * .2;
      const y = (event.clientY - rect.top - rect.height / 2) * .2;

      icon.style.setProperty('--magnet-x', `${x}px`);
      icon.style.setProperty('--magnet-y', `${y}px`);
    });

    icon.addEventListener('pointerleave', () => {
      icon.style.setProperty('--magnet-x', '0px');
      icon.style.setProperty('--magnet-y', '0px');
    });
  });
})();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade').forEach(element => {
  element.style.animationPlayState = 'paused';
  revealObserver.observe(element);
});

(function initMobileParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const hero = canvas.parentElement;
  const context = canvas.getContext('2d');

  function resize() {
    canvas.width = hero.offsetWidth || window.innerWidth;
    canvas.height = hero.offsetHeight || window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  const colors = [
    [245, 165, 36],
    [100, 181, 246],
    [138, 125, 255],
    [56, 211, 159],
    [251, 113, 133],
    [34, 211, 238]
  ];

  const particles = Array.from({ length: 38 }, () => {
    const z = Math.random();
    return {
      x: Math.random() * 400,
      y: Math.random() * 900,
      z,
      size: 1.5 + z * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - .5) * .3,
      vy: (Math.random() - .5) * .22,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: .005 + Math.random() * .013,
      twinkle: .45 + Math.random() * .55
    };
  });

  const blobs = [
    { rx:.18, ry:.20, radius:160, color:'100,181,246', alpha:.055, speed:.0022, ox:30, oy:20 },
    { rx:.78, ry:.75, radius:140, color:'138,125,255', alpha:.05, speed:.0018, ox:-25, oy:30 },
    { rx:.50, ry:.50, radius:200, color:'56,211,159', alpha:.035, speed:.0015, ox:20, oy:-25 },
    { rx:.85, ry:.18, radius:110, color:'245,165,36', alpha:.04, speed:.0025, ox:-20, oy:15 }
  ];

  const streaks = [];
  function spawnStreak() {
    const color = colors[Math.floor(Math.random() * colors.length)];
    streaks.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * .5,
      len: 40 + Math.random() * 80,
      angle: Math.PI * .2 + Math.random() * .3,
      speed: 3 + Math.random() * 4,
      life: 0,
      maxLife: 35 + Math.random() * 25,
      color
    });
  }

  setInterval(spawnStreak, 2200);

  function drawGrid(time) {
    const width = canvas.width;
    const height = canvas.height;
    const vx = width * .5;
    const vy = height * .62;

    context.save();
    context.globalAlpha = .07;

    for (let i = 0; i < 10; i++) {
      const progress = i / 10;
      const y = vy + (height - vy) * progress + Math.sin(time * .0008 + i) * 3;
      if (y > height) break;

      const xLeft = vx - (width * .9) * progress;
      const xRight = vx + (width * .9) * progress;
      const gradient = context.createLinearGradient(0, y, width, y);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(.35, 'rgba(100,181,246,.6)');
      gradient.addColorStop(.65, 'rgba(138,125,255,.6)');
      gradient.addColorStop(1, 'transparent');

      context.beginPath();
      context.moveTo(Math.max(0, xLeft), y);
      context.lineTo(Math.min(width, xRight), y);
      context.strokeStyle = gradient;
      context.lineWidth = .6;
      context.stroke();
    }

    for (let i = 0; i <= 11; i++) {
      const x = (i / 11) * width;
      const gradient = context.createLinearGradient(vx, vy, x, height);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(.4, 'rgba(100,181,246,.35)');
      gradient.addColorStop(1, 'transparent');

      context.beginPath();
      context.moveTo(vx, vy);
      context.lineTo(x, height);
      context.strokeStyle = gradient;
      context.lineWidth = .5;
      context.stroke();
    }

    context.restore();
  }

  function drawFlare(x, y, radius, color, alpha) {
    context.save();
    context.globalAlpha = alpha * .5;

    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI;
      const len = radius * 5;
      const gradient = context.createLinearGradient(
        x - Math.cos(angle) * len, y - Math.sin(angle) * len,
        x + Math.cos(angle) * len, y + Math.sin(angle) * len
      );
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(.45, `rgba(${color.join(',')},0.55)`);
      gradient.addColorStop(.55, 'rgba(255,255,255,0.8)');
      gradient.addColorStop(.65, `rgba(${color.join(',')},0.55)`);
      gradient.addColorStop(1, 'transparent');

      context.strokeStyle = gradient;
      context.lineWidth = .8;
      context.beginPath();
      context.moveTo(x - Math.cos(angle) * len, y - Math.sin(angle) * len);
      context.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
      context.stroke();
    }

    const halo = context.createRadialGradient(x, y, radius * .5, x, y, radius * 3.5);
    halo.addColorStop(0, `rgba(${color.join(',')},0.15)`);
    halo.addColorStop(1, 'transparent');
    context.fillStyle = halo;
    context.beginPath();
    context.arc(x, y, radius * 3.5, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  let time = 0;
  function frame() {
    time++;
    context.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid(time);

    blobs.forEach(blob => {
      const x = canvas.width * blob.rx + Math.sin(time * blob.speed) * blob.ox;
      const y = canvas.height * blob.ry + Math.cos(time * blob.speed * 1.3) * blob.oy;
      const gradient = context.createRadialGradient(x, y, 0, x, y, blob.radius);
      gradient.addColorStop(0, `rgba(${blob.color},${blob.alpha})`);
      gradient.addColorStop(1, 'transparent');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, blob.radius, 0, Math.PI * 2);
      context.fill();
    });

    for (let i = streaks.length - 1; i >= 0; i--) {
      const streak = streaks[i];
      streak.x += Math.cos(streak.angle) * streak.speed;
      streak.y += Math.sin(streak.angle) * streak.speed;
      streak.life++;
      if (streak.life > streak.maxLife) {
        streaks.splice(i, 1);
        continue;
      }

      const progress = streak.life / streak.maxLife;
      const alpha = Math.sin(progress * Math.PI) * .7;
      const gradient = context.createLinearGradient(
        streak.x - Math.cos(streak.angle) * streak.len,
        streak.y - Math.sin(streak.angle) * streak.len,
        streak.x,
        streak.y
      );
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(1, `rgba(${streak.color.join(',')},${alpha})`);
      context.strokeStyle = gradient;
      context.lineWidth = 1.2;
      context.beginPath();
      context.moveTo(streak.x - Math.cos(streak.angle) * streak.len, streak.y - Math.sin(streak.angle) * streak.len);
      context.lineTo(streak.x, streak.y);
      context.stroke();
    }

    particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < -30) particle.x = canvas.width + 30;
      if (particle.x > canvas.width + 30) particle.x = -30;
      if (particle.y < -30) particle.y = canvas.height + 30;
      if (particle.y > canvas.height + 30) particle.y = -30;

      particle.phase += particle.twinkleSpeed;
      const alpha = Math.max(0, Math.min(1, particle.twinkle + Math.sin(particle.phase) * .35));
      const size = particle.size * (.65 + Math.sin(particle.phase * 1.2) * .35);
      const [r, g, b] = particle.color;

      const glow = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, size * 6);
      glow.addColorStop(0, `rgba(${r},${g},${b},${alpha * .55})`);
      glow.addColorStop(.4, `rgba(${r},${g},${b},${alpha * .15})`);
      glow.addColorStop(1, 'transparent');
      context.fillStyle = glow;
      context.beginPath();
      context.arc(particle.x, particle.y, size * 6, 0, Math.PI * 2);
      context.fill();

      const core = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, size);
      core.addColorStop(0, `rgba(255,255,255,${alpha * .95})`);
      core.addColorStop(.35, `rgba(${r},${g},${b},${alpha})`);
      core.addColorStop(1, `rgba(${r},${g},${b},0)`);
      context.fillStyle = core;
      context.beginPath();
      context.arc(particle.x, particle.y, size, 0, Math.PI * 2);
      context.fill();

      if (particle.z > .82 && alpha > .7) {
        drawFlare(particle.x, particle.y, size, particle.color, alpha * .4);
      }
    });

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  const track = document.getElementById('mobCardsTrack');
  if (track) {
    let position = 0;
    function scrollCards() {
      position += .45;
      if (position >= track.scrollWidth / 2) position = 0;
      track.style.transform = 'translateX(-' + position + 'px)';
      requestAnimationFrame(scrollCards);
    }
    requestAnimationFrame(scrollCards);
  }
})();
