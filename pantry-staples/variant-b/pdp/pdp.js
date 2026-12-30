var toastTimer;
function showToast(message) {
      var toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('visible');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.classList.remove('visible');
      }, 2200);
    }
function initPdpCarousels() {
      var pageEl = document.getElementById('page-pdp-carousels');
      if (!pageEl) return;
      var strip = pageEl.querySelector('[data-pdpc-tabs]');
      var sections = Array.prototype.slice.call(
        pageEl.querySelectorAll('[data-pdpc-section]')
      );

      /* Distance from the top of the scroller at which a section counts
         as current: the pinned header band plus the tab strip's own
         height. Read from the custom property rather than hardcoded, so
         changing --pdpc-header-h cannot desync the spy from the CSS. */
      function chromeOffset() {
        var h = parseFloat(
          getComputedStyle(pageEl).getPropertyValue('--pdpc-header-h')
        ) || 98;
        return h + (strip ? strip.offsetHeight : 48);
      }

      function setActiveTab(id) {
        if (!strip) return;
        strip.querySelectorAll('[data-pdpc-tab]').forEach(function (btn) {
          var on = btn.getAttribute('data-pdpc-tab') === id;
          btn.classList.toggle('active', on);
          btn.setAttribute('aria-selected', String(on));
        });
        /* Keep the active tab in view. The strip scrolls horizontally
           and Cooking Steps sits off-screen on a 393px frame, so a
           spy-driven change would otherwise underline a tab nobody can
           see. Done by writing the strip's own scrollLeft, NOT with
           scrollIntoView: that scrolls every ancestor scroller, so it
           would nudge the PDP vertically and fight an in-flight
           tap-scroll. */
        var on = strip.querySelector('[data-pdpc-tab].active');
        if (!on) return;
        var left = on.offsetLeft - 16;
        var right = on.offsetLeft + on.offsetWidth + 16;
        if (left < strip.scrollLeft) {
          strip.scrollTo({ left: left, behavior: 'smooth' });
        } else if (right > strip.scrollLeft + strip.clientWidth) {
          strip.scrollTo({ left: right - strip.clientWidth, behavior: 'smooth' });
        }
      }

      /* A tap-scroll animates through every section between here and the
         target, and the spy would repaint the underline the whole way
         down. Suppressed until the target lands. */
      var suppressSpy = false;
      var suppressTimer = null;

      function spy() {
        if (suppressSpy || !sections.length) return;
        /* The page is display:none until the route activates it, so every
           measurement reads 0. Without this guard the bottom-of-page
           branch below is true on an unmeasurable page (0 >= -4) and the
           screen opens with Cooking Steps underlined. */
        if (!pageEl.clientHeight) return;
        var limit = pageEl.scrollTop + chromeOffset() + 8;
        var current = sections[0];
        sections.forEach(function (sec) {
          if (sec.offsetTop <= limit) current = sec;
        });
        /* The last section is shorter than the viewport, so its top edge
           never reaches the threshold and it would never activate. Snap
           to it once the page is scrolled out. */
        if (pageEl.scrollTop + pageEl.clientHeight >= pageEl.scrollHeight - 4) {
          current = sections[sections.length - 1];
        }
        setActiveTab(current.getAttribute('data-pdpc-section'));
      }

      var raf = null;
      pageEl.addEventListener('scroll', function () {
        /* The band's surface is transparent at rest, so the back and
           bookmark pills read as floating on the photo; it arrives as
           soon as the hero starts moving. */
        pageEl.classList.toggle('pdpc-is-scrolled', pageEl.scrollTop > 8);
        if (raf === null) {
          raf = requestAnimationFrame(function () { raf = null; spy(); });
        }
      }, { passive: true });

      /* ---------- Aside jump to the carousels ----------
         The button is in the stage aside, OUTSIDE pageEl, so it cannot
         ride the delegated click listener below; it is bound here instead
         of in its own init so it can reuse chromeOffset() and the spy
         suppression.

         Written as pageEl.scrollTo rather than target.scrollIntoView, for
         two reasons the tab handler does not have to care about:

         1. scrollIntoView walks every ancestor scroller, and this click
            originates outside the frame, so it would scroll the shell
            page as well as the PDP and shift the device under the cursor.
         2. The offset the tab handler gets from scroll-margin-top on
            .pdpc-section-anchor is not available here — the carousels are
            .pdpc-top-rated-section, which carries no such margin — so the
            chrome has to be subtracted explicitly or the heading lands
            under the pinned header.

         offsetTop is relative to pageEl: .pdpc-body is unpositioned and
         pageEl is absolute, so it is the offsetParent. The spy above
         already relies on this. */
      document.querySelectorAll('[data-pdpc-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = pageEl.querySelector(
            '[data-pdpc-shelf="' + btn.getAttribute('data-pdpc-jump') + '"]'
          );
          if (!target) return;
          suppressSpy = true;
          clearTimeout(suppressTimer);
          pageEl.scrollTo({
            top: Math.max(0, target.offsetTop - chromeOffset()),
            behavior: 'smooth'
          });
          /* Focus moves into the frame so a keyboard reviewer arrives at
             the carousel rather than still being parked in the aside. The
             heading is not focusable on its own. */
          var head = target.querySelector('.pdpc-top-rated-section__title');
          if (head) {
            head.setAttribute('tabindex', '-1');
            head.focus({ preventScroll: true });
          }
          suppressTimer = setTimeout(function () { suppressSpy = false; spy(); }, 600);
        });
      });

      pageEl.addEventListener('click', function (e) {
        var tabBtn = e.target.closest('[data-pdpc-tab]');
        if (tabBtn) {
          e.preventDefault();
          var id = tabBtn.getAttribute('data-pdpc-tab');
          var target = pageEl.querySelector('[data-pdpc-section="' + id + '"]');
          if (!target) return;
          setActiveTab(id);
          suppressSpy = true;
          clearTimeout(suppressTimer);
          /* scroll-margin-top on .pdpc-section-anchor supplies the
             offset, so the section lands below the pinned chrome rather
             than under it. */
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          suppressTimer = setTimeout(function () { suppressSpy = false; spy(); }, 600);
          return;
        }

        var accBtn = e.target.closest('[data-pdpc-acc]');
        if (accBtn) {
          var acc = accBtn.closest('.pdpc-acc');
          if (!acc) return;
          var open = acc.getAttribute('data-expanded') !== 'false';
          acc.setAttribute('data-expanded', open ? 'false' : 'true');
          accBtn.setAttribute('aria-expanded', String(!open));
          /* Collapsing shifts every offset below it, so the underline
             would sit on stale geometry until the next scroll event. */
          spy();
          return;
        }

        var more = e.target.closest('[data-pdpc-read-more]');
        if (more) {
          var desc = pageEl.querySelector('[data-pdpc-description]');
          if (desc) desc.classList.remove('pdpc-details__description--clamped');
          more.hidden = true;
          spy();
          return;
        }

        var bookmark = e.target.closest('.pdpc-hero__bookmark');
        if (bookmark) {
          var saved = bookmark.classList.toggle('pdpc-is-saved');
          bookmark.setAttribute('aria-pressed', String(saved));
          return;
        }

        /* Add and stepper. One quantity per card, held on the card as
           data-cart-qty; .pdpc-is-selected is what swaps the plus button
           for the stepper in CSS. Nothing reaches the cart badge: these
           cards are not in this file's cart model, and wiring them into
           it would make the badge count meals the box does not hold. */
        var card = e.target.closest('.pdpc-addon-card, .pdpc-fav-card');
        if (!card) return;
        var qty = parseInt(card.getAttribute('data-cart-qty'), 10) || 0;
        if (e.target.closest('.pdpc-fav-card__add')) {
          qty = 1;
        } else if (e.target.closest('.pdpc-fav-card__stepper-inc')) {
          qty = qty + 1;
        } else if (e.target.closest('.pdpc-fav-card__stepper-dec')) {
          qty = Math.max(0, qty - 1);
        } else {
          return;
        }
        card.setAttribute('data-cart-qty', String(qty));
        card.classList.toggle('pdpc-is-selected', qty > 0);
        var qtyEl = card.querySelector('.pdpc-fav-card__qty');
        if (qtyEl) qtyEl.textContent = String(qty);
      });

      /* Protein swap. The radios are real inputs inside labels, so the
         browser handles selection; this only moves the class the row
         skin is drawn from. */
      pageEl.querySelectorAll('.pdpc-swap-row input[type="radio"]').forEach(
        function (input) {
          input.addEventListener('change', function () {
            pageEl.querySelectorAll('.pdpc-swap-row').forEach(function (row) {
              row.classList.remove('pdpc-selected');
            });
            var row = input.closest('.pdpc-swap-row');
            if (row) row.classList.add('pdpc-selected');
          });
        }
      );

      /* Carousel nav. One page is one carousel viewport width, so the
         dot count is ceil(scrollWidth / clientWidth) and tracks however
         many cards a carousel actually holds. The whole row hides when
         everything fits in one page.

         Exposed as _syncPdpcNav on the nav element and picked up by
         syncAllScrollers(), matching .premium-section: clientWidth reads
         0 while the page is display:none, so the dots cannot be
         measured until the route makes the section visible. */
      pageEl.querySelectorAll('[data-pdpc-nav]').forEach(function (nav) {
        var section = nav.closest('.pdpc-mlt-related-section');
        var carousel = section && section.querySelector('.pdpc-mlt-related-carousel');
        if (!carousel) return;

        function sync() {
          var page = carousel.clientWidth;
          if (!page) return;
          var maxScroll = carousel.scrollWidth - page;
          var pages = maxScroll > 1 ? Math.ceil(carousel.scrollWidth / page) : 1;
          nav.hidden = pages < 2;
          if (nav.hidden) return;
          var dots = nav.querySelector('[data-pdpc-nav-dots]');
          var active = Math.min(pages - 1, Math.round(carousel.scrollLeft / page));
          /* Rebuilt only when the page count changed, so tapping a dot
             does not destroy the node mid-interaction. */
          if (dots && dots.children.length !== pages) {
            dots.innerHTML = '';
            for (var i = 0; i < pages; i++) {
              var dot = document.createElement('button');
              dot.type = 'button';
              dot.className = 'pdpc-mlt-carousel-nav__dot';
              dot.setAttribute('data-pdpc-nav-dot', String(i));
              dot.setAttribute('aria-label', 'Go to page ' + (i + 1) + ' of ' + pages);
              dots.appendChild(dot);
            }
          }
          if (dots) {
            Array.prototype.slice.call(dots.children).forEach(function (dot, i) {
              dot.setAttribute('aria-current', i === active ? 'true' : 'false');
            });
          }
          var prev = nav.querySelector('[data-pdpc-nav-arrow="prev"]');
          var next = nav.querySelector('[data-pdpc-nav-arrow="next"]');
          if (prev) prev.disabled = carousel.scrollLeft <= 1;
          if (next) next.disabled = carousel.scrollLeft >= maxScroll - 1;
        }

        nav._syncPdpcNav = sync;

        nav.addEventListener('click', function (e) {
          var arrow = e.target.closest('[data-pdpc-nav-arrow]');
          var dot = e.target.closest('[data-pdpc-nav-dot]');
          if (!arrow && !dot) return;
          e.preventDefault();
          var page = carousel.clientWidth;
          var left = arrow
            ? carousel.scrollLeft +
              (arrow.getAttribute('data-pdpc-nav-arrow') === 'next' ? page : -page)
            : Number(dot.getAttribute('data-pdpc-nav-dot')) * page;
          carousel.scrollTo({ left: left, behavior: 'smooth' });
        });

        /* Keeps the dots and arrow states in step with a manual swipe. */
        carousel.addEventListener('scroll', sync, { passive: true });
        sync();
      });

      spy();
    }
function fitPdp() {
  var h = innerHeight - 8;
  var w = innerWidth;
  document.documentElement.style.setProperty('--device-scale', Math.max(.2, Math.min(1, h / 880, w / 421)).toFixed(4));
}
function scrollToCustomization() {
  var page = document.getElementById('page-pdp-carousels');
  var tabs = page.querySelector('[data-pdpc-tabs]');
  var headerHeight = parseFloat(getComputedStyle(page).getPropertyValue('--pdpc-header-h')) || 98;
  page.scrollTop = Math.max(0, tabs.offsetTop - headerHeight);
}
window.addEventListener('message', function (event) {
  if (event.source !== window.parent || !event.data || event.data.type !== 'show-customization') return;
  requestAnimationFrame(scrollToCustomization);
});
window.addEventListener('resize', fitPdp);
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('page-pdp-carousels').classList.add('active');
  fitPdp(); initPdpCarousels();
  document.querySelectorAll('[data-pdpc-nav]').forEach(function (nav) { if (nav._syncPdpcNav) nav._syncPdpcNav(); });
  // Open at the top of the recipe, rather than jumping to customization.
});
