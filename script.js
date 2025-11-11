
document.querySelectorAll(".corner-frame").forEach((frame) => {
  if (!frame.querySelector(".corner-a")) {
    const a = document.createElement("div");
    a.className = "corner-a";
    const b = document.createElement("div");
    b.className = "corner-b";
    frame.append(a, b);
  }
});


const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.25 }
);


document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});








////AS SEEN SECTION////////////
document.addEventListener('DOMContentLoaded', () => {
  const boxes = document.querySelectorAll('.feature-box');
  const observer = new IntersectionObserver((entries, ob) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${idx * 100}ms`;
        entry.target.classList.add('animate');
        ob.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  boxes.forEach(box => observer.observe(box));
});






////WHY Us/////////////


document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll("#why-us .reveal");
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );

  items.forEach(el => {
    io.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      el.classList.add("show");
    }
  });
});






/////Experience section//////////////

const revealObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      revealObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.2 }
);

document.querySelectorAll('.experience-section .reveal').forEach(el => revealObserver.observe(el));


function countUp(el) {
  const target = Number(el.dataset.target || 0);
  const suffix = el.dataset.suffix || "";
  const duration = 1200;
  const startTime = performance.now();

  function step(time) {
    const progress = Math.min(1, (time - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const countObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      countUp(e.target);
      countObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.6 }
);

document.querySelectorAll('.experience-section .xp-num').forEach(num => countObserver.observe(num));








//////gallery section///////////////

(function(){
  const items = document.querySelectorAll('[data-animate]');
  if (!items.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        obs.unobserve(entry.target); 
      }
    });
  }, { root: null, threshold: 0.18 });

  items.forEach(el => obs.observe(el));
})();








///-packages section////////////

(function () {
  const section = document.querySelector('#bands-grid');
  if (!section) return;

  const targets = section.querySelectorAll('.bands-title, .band-link, .bands-cta');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  targets.forEach((el) => observer.observe(el));
})();






/////testimonial section/////////
(() => {
  const section = document.querySelector('.reviews-section');
  if (!section || section.dataset.reviewsInit === '1') return;
  section.dataset.reviewsInit = '1';

  const cards = section.querySelectorAll('.review-card');


  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        cards.forEach(c => c.classList.add('in-view'));
        sectionIO.disconnect();
      }
    });
  }, { threshold: 0.2 });
  sectionIO.observe(section);

  
  const slider = section.querySelector('.reviews-slider');
  let down = false, sx = 0, sl = 0;
  slider.addEventListener('pointerdown', e => { down = true; sx = e.clientX; sl = slider.scrollLeft; slider.setPointerCapture(e.pointerId); });
  slider.addEventListener('pointerup',   e => { down = false; slider.releasePointerCapture?.(e.pointerId); });
  slider.addEventListener('pointerleave',() => { down = false; });
  slider.addEventListener('pointermove', e => {
    if (!down) return;
    e.preventDefault();
    slider.scrollLeft = sl - (e.clientX - sx) * 1.5;
  });
})();






////video card gallery section/////////

(() => {
  const video  = document.getElementById('tourVideo');
  const toggle = document.getElementById('tourToggle');
  if (!video || !toggle) return;

  toggle.dataset.state = 'play';
  toggle.classList.remove('is-hidden');

  const togglePlay = () => {
    if (video.paused || video.ended) {
      video.muted = false;
      video.play().then(() => {
        toggle.dataset.state = 'pause';
        toggle.classList.add('is-hidden');
      }).catch(() => {
        toggle.dataset.state = 'play';
        toggle.classList.remove('is-hidden');
      });
    } else {
      video.pause();
      toggle.dataset.state = 'play';
      toggle.classList.remove('is-hidden');
    }
  };

  toggle.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);

  video.addEventListener('ended', () => {
    toggle.dataset.state = 'play';
    toggle.classList.remove('is-hidden');
  });
  video.addEventListener('pause', () => {
    if (!video.ended) {
      toggle.dataset.state = 'play';
      toggle.classList.remove('is-hidden');
    }
  });
  video.addEventListener('play', () => {
    toggle.dataset.state = 'pause';
    toggle.classList.add('is-hidden');
  });
})();


(() => {
  const els = document.querySelectorAll('#virtual-tour .reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  els.forEach(el => obs.observe(el));
})();






/////contact form section/////////////////

(function(){
  const card = document.querySelector('.tce-contact__card');
  if (!card) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => { if (e.isIntersecting) card.classList.add('in-view'); });
  }, { threshold: 0.18 });
  io.observe(card);
})();












////footer section//////////
document.getElementById('tce-year').textContent = new Date().getFullYear();
