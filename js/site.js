
// Fibre installation card: prefer the real project photograph, but fall back
// to the locally hosted illustration if the external photo host is unavailable.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[data-fallback]').forEach(image => {
    const fallback = image.dataset.fallback;
    if (!fallback) return;
    image.addEventListener('error', () => {
      if (image.dataset.fallbackUsed === 'true') return;
      image.dataset.fallbackUsed = 'true';
      image.removeAttribute('srcset');
      image.src = fallback;
    }, { once: true });
  });
});

document.addEventListener('DOMContentLoaded', () => {

    // RESPONSIVE NAVIGATION AND DROPDOWN CONTROLS
    const toggle = document.querySelector('.menu-toggle');
    const navEl = document.querySelector('.nav');

    if (toggle && navEl) {
        toggle.addEventListener('click', () => {
            const open = navEl.classList.toggle('active');
            toggle.setAttribute('aria-expanded', String(open));
            toggle.textContent = open ? '×' : '☰';
        });
    }

    if (navEl) {
        const dropdowns = Array.from(navEl.querySelectorAll('.nav-drop'));
        const closeDropdowns = (except = null) => {
            dropdowns.forEach(drop => {
                if (drop !== except) {
                    drop.classList.remove('open');
                    const button = drop.querySelector(':scope > button');
                    if (button) button.setAttribute('aria-expanded', 'false');
                }
            });
        };

        dropdowns.forEach(drop => {
            const button = drop.querySelector(':scope > button');
            if (!button) return;
            button.setAttribute('aria-haspopup', 'true');
            button.addEventListener('click', event => {
                event.preventDefault();
                const willOpen = !drop.classList.contains('open');
                closeDropdowns(drop);
                drop.classList.toggle('open', willOpen);
                button.setAttribute('aria-expanded', String(willOpen));
            });
            drop.addEventListener('mouseenter', () => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    closeDropdowns(drop);
                    drop.classList.add('open');
                    button.setAttribute('aria-expanded', 'true');
                }
            });
            drop.addEventListener('mouseleave', () => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    drop.classList.remove('open');
                    button.setAttribute('aria-expanded', 'false');
                }
            });
        });

        document.addEventListener('click', event => {
            if (!navEl.contains(event.target)) closeDropdowns();
            if (toggle && !toggle.contains(event.target) && !navEl.contains(event.target)) {
                navEl.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.textContent = '☰';
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeDropdowns();
                if (toggle) {
                    navEl.classList.remove('active');
                    toggle.setAttribute('aria-expanded', 'false');
                    toggle.textContent = '☰';
                }
            }
        });

        navEl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeDropdowns();
                if (window.innerWidth <= 760 && toggle) {
                    navEl.classList.remove('active');
                    toggle.setAttribute('aria-expanded', 'false');
                    toggle.textContent = '☰';
                }
            });
        });
    }

    // AUTOMATIC COPYRIGHT YEAR
    document.querySelectorAll('[data-year]').forEach(el => {
        el.textContent = new Date().getFullYear();
    });

    // IMPORTANT:
    // Do not add a lead-form submit handler here.
    // The form is handled exclusively by js/contact-form.js using EmailJS.

});


// ACCESSIBLE TECHNOLOGY BRANDS CAROUSEL
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-brand-carousel]').forEach((viewport) => {
        const section = viewport.closest('.brand-carousel-section');
        const button = section && section.querySelector('.brand-carousel-toggle');
        const track = viewport.querySelector('.brand-carousel-track');
        if (!button || !track) return;

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
            button.disabled = true;
            button.textContent = 'Motion reduced';
            button.setAttribute('aria-label', 'Carousel animation disabled by reduced-motion preference');
            return;
        }

        button.addEventListener('click', () => {
            const paused = viewport.classList.toggle('is-paused');
            button.setAttribute('aria-pressed', String(paused));
            button.textContent = paused ? 'Resume' : 'Pause';
            button.setAttribute('aria-label', paused ? 'Resume technology brand carousel' : 'Pause technology brand carousel');
        });
    });
});


// HOMEPAGE IMPACT COUNTERS: COUNT UP, CELEBRATE FOR 3 SECONDS, REPEAT
document.addEventListener('DOMContentLoaded', () => {
    const counterSection = document.querySelector('[data-impact-counters]');
    if (!counterSection) return;

    const cards = Array.from(counterSection.querySelectorAll('.impact-card'));
    const reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const counters = cards.map(card => {
        const number = card.querySelector('[data-count]');
        return {
            card,
            number,
            target: Number(number && number.dataset.count) || 0,
            suffix: number ? (number.dataset.suffix || '') : ''
        };
    }).filter(item => item.number && item.target > 0);

    if (reduceMotion) {
        counters.forEach(item => {
            item.number.textContent = item.target.toLocaleString() + item.suffix;
        });
        return;
    }

    let visible = false;
    let stopped = false;
    let frameId = 0;
    let cycleTimer = 0;
    let cycleStartedAt = 0;
    const countDuration = 2400;
    const celebrationDuration = 3000;
    const formatter = new Intl.NumberFormat();

    const render = (item, value) => {
        item.number.textContent = formatter.format(Math.min(item.target, Math.floor(value))) + item.suffix;
    };

    const resetCounters = () => {
        counters.forEach(item => {
            item.card.classList.remove('is-counting', 'is-celebrating');
            render(item, 0);
        });
    };

    const animateCount = timestamp => {
        if (!visible || stopped) return;
        if (!cycleStartedAt) cycleStartedAt = timestamp;
        const progress = Math.min((timestamp - cycleStartedAt) / countDuration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        counters.forEach(item => render(item, item.target * eased));

        if (progress < 1) {
            frameId = window.requestAnimationFrame(animateCount);
            return;
        }

        counters.forEach(item => {
            render(item, item.target);
            item.card.classList.remove('is-counting');
            item.card.classList.add('is-celebrating');
        });

        cycleTimer = window.setTimeout(() => {
            if (!visible || stopped) return;
            resetCounters();
            cycleStartedAt = 0;
            counters.forEach(item => item.card.classList.add('is-counting'));
            frameId = window.requestAnimationFrame(animateCount);
        }, celebrationDuration);
    };

    const startCycle = () => {
        if (!visible || stopped || frameId || cycleTimer) return;
        cycleStartedAt = 0;
        counters.forEach(item => item.card.classList.add('is-counting'));
        frameId = window.requestAnimationFrame(animateCount);
    };

    const stopCycle = () => {
        if (frameId) window.cancelAnimationFrame(frameId);
        if (cycleTimer) window.clearTimeout(cycleTimer);
        frameId = 0;
        cycleTimer = 0;
        cycleStartedAt = 0;
        resetCounters();
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            visible = entries.some(entry => entry.isIntersecting);
            if (visible) {
                startCycle();
            } else {
                stopCycle();
            }
        }, { threshold: 0.22 });
        observer.observe(counterSection);
    } else {
        visible = true;
        startCycle();
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopCycle();
        } else if (visible) {
            startCycle();
        }
    });
});


// SET CURRENT PAGE STATE ACROSS ALL NAVIGATION GROUPS

// SET CURRENT PAGE STATE ACROSS ALL NAVIGATION GROUPS
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    const currentPath = (value) => {
        let path = value || '/';

        try {
            path = new URL(path, window.location.origin).pathname;
        } catch (error) {
            return '/';
        }

        // Correctly remove trailing slashes
        path = path.replace(/\/+$/, '');

        // Treat index.html and the directory URL as the same page
        if (!path || path.endsWith('/index.html')) {
            return path.replace(/index\.html$/, '') || '/';
        }

        return path;
    };

    const pagePath = currentPath(window.location.pathname);
    const pageHash = window.location.hash;

    const links = nav.querySelectorAll('a[href]');
    let activeLink = null;

    links.forEach(link => {
        link.classList.remove('active');
        link.removeAttribute('aria-current');

        let target;

        try {
            target = new URL(link.getAttribute('href'), window.location.href);
        } catch (error) {
            return;
        }

        const samePage = currentPath(target.pathname) === pagePath;
        const sameHash = target.hash && target.hash === pageHash;

        if (samePage && (!target.hash || sameHash)) {
            if (!activeLink || sameHash) {
                activeLink = link;
            }
        }
    });

    if (activeLink) {
        activeLink.classList.add('active');
        activeLink.setAttribute('aria-current', 'page');

        const parentDropdown = activeLink.closest('.nav-drop');

        if (parentDropdown) {
            parentDropdown.classList.add('active-parent');

            const trigger = parentDropdown.querySelector(':scope > button');

            if (trigger) {
                trigger.setAttribute('aria-current', 'page');
            }
        }
    }

    // Highlight the Services parent on the main services landing page
    const currentFile = pagePath.split('/').pop() || 'index.html';

    if (currentFile === 'services.html') {
        const services = nav.querySelector(
            '.nav-drop > .drop-menu a[href="services.html"]'
        );

        const parent = services
            ? services.closest('.nav-drop')
            : nav.querySelector('.nav-drop:first-of-type');

        if (parent) {
            parent.classList.add('active-parent');

            const trigger = parent.querySelector(':scope > button');

            if (trigger) {
                trigger.setAttribute('aria-current', 'page');
            }
        }
    }
});


// HOMEPAGE SOLUTIONS CAROUSEL — seamless cyclic loop
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-home-carousel]').forEach(carousel => {
    const viewport = carousel.querySelector('.home-carousel-viewport');
    const track = carousel.querySelector('.home-carousel-track');
    const slides = Array.from(track ? track.querySelectorAll('.home-carousel-slide') : []);
    const prev = carousel.querySelector('.home-carousel-prev');
    const next = carousel.querySelector('.home-carousel-next');
    const dots = Array.from(carousel.querySelectorAll('.home-carousel-dots button'));
    const status = carousel.querySelector('.home-carousel-status');
    if (!viewport || !track || slides.length < 2 || !prev || !next || dots.length !== slides.length) return;

    // Keep carousel photos lazy until the carousel is near the visitor's viewport.
    // Then decode the current and next image ahead of the transition.
    const warmSlideImage = index => {
      const slide = slides[(index + slides.length) % slides.length];
      const image = slide && slide.querySelector('img');
      const imageFrame = slide && slide.querySelector('.home-solution-image');
      if (!image || !imageFrame || image.dataset.warmed === 'true') return;
      image.dataset.warmed = 'true';
      image.loading = 'eager';
      image.fetchPriority = index === 0 ? 'high' : 'low';

      const markReady = () => {
        if (image.naturalWidth > 0) {
          imageFrame.classList.remove('image-loading');
          imageFrame.classList.add('image-ready');
        }
      };
      const markUnavailable = () => {
        imageFrame.classList.remove('image-loading');
        imageFrame.classList.add('image-unavailable');
        image.alt = '';
      };

      imageFrame.classList.add('image-loading');
      image.addEventListener('load', markReady, { once: true });
      image.addEventListener('error', markUnavailable, { once: true });
      if (image.complete) {
        if (image.naturalWidth > 0) markReady();
        else markUnavailable();
      } else if (typeof image.decode === 'function') {
        image.decode().then(markReady).catch(() => {
          if (image.complete && image.naturalWidth === 0) markUnavailable();
        });
      }
    };

    const warmInitialSlides = () => {
      warmSlideImage(0);
      warmSlideImage(1);
    };
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          warmInitialSlides();
          imageObserver.disconnect();
        }
      }, { rootMargin: '650px 0px' });
      imageObserver.observe(carousel);
    } else {
      warmInitialSlides();
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduceMotion ? 0 : 720;
    const interval = 5200;
    let position = 1;
    let timer = null;
    let startX = 0;
    let startY = 0;
    let pointerActive = false;
    let paused = false;
    let moving = false;

    // Add boundary copies so the first/last transition never visibly jumps.
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);
    [firstClone, lastClone].forEach(clone => {
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('inert', '');
      clone.classList.add('home-carousel-clone');
    });
    track.insertBefore(lastClone, slides[0]);
    track.appendChild(firstClone);
    track.style.transition = duration ? 'transform ' + duration + 'ms cubic-bezier(.22,.61,.36,1)' : 'none';
    track.style.willChange = 'transform';

    function logicalIndex() {
      return (position - 1 + slides.length) % slides.length;
    }

    function updateControls() {
      const active = logicalIndex();
      dots.forEach((dot, index) => {
        if (index === active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (status) status.textContent = 'Slide ' + (active + 1) + ' of ' + slides.length;
    }

    function placeTrack(animate) {
      track.style.transition = animate && duration
        ? 'transform ' + duration + 'ms cubic-bezier(.22,.61,.36,1)'
        : 'none';
      track.style.transform = 'translate3d(-' + (position * 100) + '%,0,0)';
      updateControls();
    }

    function moveTo(nextPosition) {
      if (moving) return;
      moving = true;
      position = nextPosition;
      warmSlideImage(nextPosition - 1);
      warmSlideImage(nextPosition);
      placeTrack(true);
      if (!duration) {
        settleBoundary();
        moving = false;
      }
    }

    function settleBoundary() {
      if (position === 0) {
        position = slides.length;
        placeTrack(false);
      } else if (position === slides.length + 1) {
        position = 1;
        placeTrack(false);
      }
    }

    track.addEventListener('transitionend', event => {
      if (event.target !== track || event.propertyName !== 'transform') return;
      settleBoundary();
      moving = false;
    });

    function stopAutoplay() {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
    }

    function startAutoplay() {
      stopAutoplay();
      if (reduceMotion || paused || document.hidden) return;
      timer = window.setInterval(() => moveTo(position + 1), interval);
    }

    function pauseAutoplay() { paused = true; stopAutoplay(); }
    function resumeAutoplay() { paused = false; startAutoplay(); }

    prev.addEventListener('click', () => { moveTo(position - 1); startAutoplay(); });
    next.addEventListener('click', () => { moveTo(position + 1); startAutoplay(); });
    dots.forEach((dot, index) => dot.addEventListener('click', () => {
      moveTo(index + 1);
      startAutoplay();
    }));

    carousel.addEventListener('mouseenter', pauseAutoplay);
    carousel.addEventListener('mouseleave', resumeAutoplay);
    carousel.addEventListener('focusin', pauseAutoplay);
    carousel.addEventListener('focusout', event => {
      if (!carousel.contains(event.relatedTarget)) resumeAutoplay();
    });
    carousel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); moveTo(position - 1); startAutoplay(); }
      if (event.key === 'ArrowRight') { event.preventDefault(); moveTo(position + 1); startAutoplay(); }
    });

    viewport.addEventListener('pointerdown', event => {
      startX = event.clientX;
      startY = event.clientY;
      pointerActive = true;
    });
    viewport.addEventListener('pointerup', event => {
      if (!pointerActive) return;
      pointerActive = false;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
      moveTo(position + (dx < 0 ? 1 : -1));
      startAutoplay();
    });
    viewport.addEventListener('pointercancel', () => { pointerActive = false; });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoplay();
      else if (!paused) startAutoplay();
    });

    placeTrack(false);
    startAutoplay();
  });
});


/* About promise carousel: one pillar at a time, ten-second reading interval */
(() => {
  const initPromiseCarousel = () => {
    document.querySelectorAll('.about-promise:not(.homepage-about-promise) .about-promise-window').forEach(windowEl => {
      if (windowEl.dataset.sequentialReady === 'true') return;
      const track = windowEl.querySelector('.about-promise-track');
      if (!track) return;
      const cards = Array.from(track.querySelectorAll('.about-promise-card')).slice(0, 3);
      if (cards.length !== 3) return;
      windowEl.dataset.sequentialReady = 'true';
      windowEl.setAttribute('tabindex', '0');
      windowEl.setAttribute('aria-label', 'Our Promise in Action. Each service pillar remains visible for ten seconds. Use the left and right arrow keys to change slides.');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let index = 0;
      let timer = null;
      let paused = false;

      const show = next => {
        index = (next + cards.length) % cards.length;
        cards.forEach((card, i) => {
          const active = i === index;
          card.classList.toggle('is-active', active);
          card.setAttribute('aria-hidden', active ? 'false' : 'true');
          card.inert = !active;
        });
      };
      const stop = () => {
        if (timer) window.clearInterval(timer);
        timer = null;
      };
      const start = () => {
        stop();
        if (paused || document.hidden) return;
        timer = window.setInterval(() => show(index + 1), 10000);
      };
      const pause = () => { paused = true; stop(); };
      const resume = () => { paused = false; start(); };

      track.querySelectorAll('.about-promise-card').forEach((card, i) => {
        if (i >= 3) {
          card.setAttribute('aria-hidden', 'true');
          card.inert = true;
        }
      });
      show(0);
      windowEl.addEventListener('mouseenter', pause);
      windowEl.addEventListener('mouseleave', resume);
      windowEl.addEventListener('focusin', pause);
      windowEl.addEventListener('focusout', event => {
        if (!windowEl.contains(event.relatedTarget)) resume();
      });
      windowEl.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        show(index + (event.key === 'ArrowRight' ? 1 : -1));
        start();
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else start();
      });
      start();
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPromiseCarousel, { once:true });
  else initPromiseCarousel();
})();
