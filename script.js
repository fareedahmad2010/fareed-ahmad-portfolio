const brandIntro = document.querySelector('.brand-intro');
if (brandIntro && document.documentElement.classList.contains('intro-pending')) {
  try { sessionStorage.setItem('fareedIntroSeen', '1'); } catch (error) {}
  let introFinished = false;
  const finishBrandIntro = () => {
    if (introFinished) return;
    introFinished = true;
    document.documentElement.classList.add('intro-leaving');
    window.setTimeout(() => document.documentElement.classList.remove('intro-pending', 'intro-leaving'), 470);
  };
  brandIntro.querySelector('.brand-intro-skip')?.addEventListener('click', finishBrandIntro);
  window.setTimeout(finishBrandIntro, document.body.classList.contains('home-editorial') ? 2550 : 1550);
}
document.querySelector('#year')?.replaceChildren(String(new Date().getFullYear()));
document.querySelectorAll('[data-current-year]').forEach((year) => year.textContent = String(new Date().getFullYear()));

const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('.nav');
const closeNavigation = () => {
  mainNavigation?.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation menu');
};
menuToggle?.addEventListener('click', () => {
  const opened = mainNavigation?.classList.toggle('open') ?? false;
  document.body.classList.toggle('menu-open', opened);
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.setAttribute('aria-label', opened ? 'Close navigation menu' : 'Open navigation menu');
});
document.querySelector('.nav-close')?.addEventListener('click', closeNavigation);
mainNavigation?.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', closeNavigation));
document.addEventListener('click', (event) => {
  if (mainNavigation?.classList.contains('open') && !mainNavigation.contains(event.target) && !menuToggle?.contains(event.target)) closeNavigation();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNavigation?.classList.contains('open')) {
    closeNavigation();
    menuToggle?.focus();
  }
});

const scrollProgress = document.querySelector('.scroll-progress > span');
if (scrollProgress) {
  let progressFrame = 0;
  const updateScrollProgress = () => {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(() => {
      progressFrame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    });
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress);
  updateScrollProgress();
}
const contactServiceSelect=document.querySelector('#contact-form select[name="service"]');
const requestedContactService=new URLSearchParams(window.location.search).get('service');
if(contactServiceSelect&&requestedContactService&&Array.from(contactServiceSelect.options).some(option=>option.value===requestedContactService)){contactServiceSelect.value=requestedContactService;}
document.querySelector('#contact-form')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent(`Project enquiry — ${d.get('service')}`);const body=encodeURIComponent(`Hello Fareed,\n\nMy name is ${d.get('name')} (${d.get('email')}).\n\nI'm interested in: ${d.get('service')}\n\n${d.get('message')}\n\nRegards,\n${d.get('name')}`);window.location.href=`mailto:fareedahmad2010ali@gmail.com?subject=${subject}&body=${body}`;});

const resultsMarquee = document.querySelector('[data-results-marquee]');
const resultsToggle = document.querySelector('[data-results-toggle]');

if (resultsMarquee && resultsToggle) {
  resultsToggle.addEventListener('click', () => {
    const paused = resultsMarquee.classList.toggle('is-paused');
    resultsToggle.setAttribute('aria-pressed', String(paused));
    resultsToggle.setAttribute('aria-label', paused ? 'Resume statistics animation' : 'Pause statistics animation');
    resultsToggle.innerHTML = paused ? 'Resume <span aria-hidden="true">▶</span>' : 'Pause <span aria-hidden="true">Ⅱ</span>';
  });
}

const nameTitle = document.querySelector('.name-flair');
const titleDescriptor = nameTitle?.closest('h1')?.querySelector('em');
const heroDescription = nameTitle?.closest('.hero-copy')?.querySelector('.lead');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (nameTitle && titleDescriptor && heroDescription) {
  const fullName = nameTitle.textContent.trim();
  const fullDescriptor = titleDescriptor.textContent.trim();
  nameTitle.setAttribute('aria-label', fullName);
  titleDescriptor.setAttribute('aria-label', 'Digital Creative, Web Development and AI Video');

  if (!prefersReducedMotion) {
    const descriptors = [fullDescriptor, 'Web Development · AI Video'];
    let nameCount = 0;
    let descriptorIndex = 0;
    let descriptorCount = 0;
    nameTitle.textContent = '';
    titleDescriptor.textContent = '';
    nameTitle.classList.add('typewriter-active');

    const typeDescriptor = () => {
      const descriptor = descriptors[descriptorIndex];
      titleDescriptor.classList.add('typewriter-active');
      descriptorCount += 1;
      titleDescriptor.textContent = descriptor.slice(0, descriptorCount);
      if (descriptorCount < descriptor.length) {
        window.setTimeout(typeDescriptor, 75);
      } else {
        titleDescriptor.classList.remove('typewriter-active');
        window.setTimeout(eraseDescriptor, 3200);
      }
    };

    const eraseDescriptor = () => {
      titleDescriptor.classList.add('typewriter-active');
      descriptorCount -= 1;
      titleDescriptor.textContent = descriptors[descriptorIndex].slice(0, descriptorCount);
      if (descriptorCount > 0) {
        window.setTimeout(eraseDescriptor, 32);
      } else {
        descriptorIndex = (descriptorIndex + 1) % descriptors.length;
        window.setTimeout(typeDescriptor, 260);
      }
    };

    const typeName = () => {
      nameCount += 1;
      nameTitle.textContent = fullName.slice(0, nameCount);
      if (nameCount < fullName.length) {
        window.setTimeout(typeName, 75);
      } else {
        nameTitle.classList.remove('typewriter-active');
        window.setTimeout(typeDescriptor, 240);
      }
    };
    window.setTimeout(typeName, 150);
  }
}

const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-art, .editorial-section, .story-heading, .story-chapter, .inner-hero > .eyebrow, .inner-hero > h1, .inner-hero > .lead, .inner-hero > .button, .trust, .section-heading, .service-card, .service-detail-rail > div, .project-preview-card, .manifesto-inner, .bottom-cta, .web-showcase, .about-visual, .about-copy > div, .about-story, .about-principles article, .notes-grid a, .process-card, .video-feature, .offer-grid article, .sample-card, .contact-intro, .contact-form, .featured-work-heading, .featured-project-card, .home-contact-inner'
);

if (revealTargets.length) {
  revealTargets.forEach((element) => {
    element.classList.add('motion-reveal');
    const staggered = element.matches('.service-card, .offer-grid article, .sample-card, .about-copy > div, .story-chapter, .about-principles article, .notes-grid a, .process-card, .project-preview-card, .featured-project-card');
    const siblingIndex = staggered ? Array.from(element.parentElement?.children ?? []).indexOf(element) : 0;
    element.style.setProperty('--reveal-delay', `${Math.max(0, siblingIndex) * 90}ms`);
  });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  } else {
    document.body.classList.add('motion-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' });

    revealTargets.forEach((element) => revealObserver.observe(element));
  }
}

const scrollVideoFrames = [...document.querySelectorAll('[data-scroll-video]')];

if (scrollVideoFrames.length && 'IntersectionObserver' in window) {
  const scrollVideoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target.querySelector('video');
      if (!video) return;

      if (entry.isIntersecting && entry.intersectionRatio >= 0.3 && !prefersReducedMotion && !document.hidden) {
        const playback = video.play();
        playback?.catch?.(() => {});
      } else {
        video.pause();
        if (video.readyState > 0) video.currentTime = 0;
      }
    });
  }, { threshold: [0, 0.3] });

  scrollVideoFrames.forEach((frame) => scrollVideoObserver.observe(frame));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      scrollVideoFrames.forEach((frame) => {
        const video = frame.querySelector('video');
        video?.pause();
        if (video?.readyState > 0) video.currentTime = 0;
      });
    } else {
      scrollVideoFrames.forEach((frame) => {
        scrollVideoObserver.unobserve(frame);
        scrollVideoObserver.observe(frame);
      });
    }
  });
}

if (!document.querySelector('.admin-page, .admin-lock, .whatsapp-float')) {
  const whatsappLink = document.createElement('a');
  whatsappLink.className = 'whatsapp-float';
  whatsappLink.href = 'https://wa.me/923225586295';
  whatsappLink.target = '_blank';
  whatsappLink.rel = 'noopener noreferrer';
  whatsappLink.setAttribute('aria-label', 'Chat with Fareed on WhatsApp');
  whatsappLink.title = 'Chat on WhatsApp';
  whatsappLink.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a12 12 0 0 0-10.2 18.3L4 27.5l6.3-1.7A12 12 0 1 0 16 3Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12.1 9.3c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.6 3.9c.2.3 2.7 4.2 6.5 5.7 3.2 1.3 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.9-.6-.5-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.4-1 1.2-1.2 1.5-.2.2-.4.3-.9.1-.5-.2-1.9-.7-3.5-2.1-1.3-1.1-2.1-2.5-2.4-2.9-.2-.4 0-.6.2-.8.2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8l-1.1-2.7Z" fill="currentColor"/></svg><span>WhatsApp</span>';
  document.body.append(whatsappLink);
}
