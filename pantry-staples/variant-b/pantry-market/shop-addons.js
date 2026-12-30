// Shop Add-ons behavior copied from upselling-q4. Unrelated campaign routes omitted.
const ProtoStorage = {
      _ns: 'specx-proto:upselling-q1:pantry-market:',
      get(key, fallback) {
        try { const v = localStorage.getItem(this._ns + key); return v !== null ? JSON.parse(v) : fallback; } catch { return fallback; }
      },
      set(key, value) {
        try { localStorage.setItem(this._ns + key, JSON.stringify(value)); } catch {}
      },
      remove(key) { try { localStorage.removeItem(this._ns + key); } catch {} },
      clear() {
        try { Object.keys(localStorage).filter(k => k.startsWith(this._ns)).forEach(k => localStorage.removeItem(k)); } catch {}
      }
    };

function initStatusBarTint() {
      var statusBar = document.getElementById('statusBar');
      if (!statusBar) return;

      function greenBandFor(pg) {
        /* Only the immersive band counts. .market-header is green but
           never sits under the bar, so it is deliberately not matched.

           .moment-pdp__hero joins it: moment 1's recipe photo is also
           immersive, starting at y=0 behind the bar, and it is dark
           enough that the default #232323 glyphs were unreadable on it.
           Measured rather than assumed — the clock rendered dark over
           the linguine photo until this was added.

           Generalised deliberately instead of adding a second branch:
           the rule is "a full-bleed band covers the top 54px", and the
           band's colour is not what decides it. Any future immersive
           page needs its top element listed here.

           .addon-search__header is the third, and it is the reason the
           list is a list: it is the SAME green header component as
           .market-header, which is excluded two lines up, and only the
           page's padding-top decides which behaviour is correct. Class
           name, not colour, is what can tell them apart. */
        return pg.querySelector('.store-header-green, .moment-pdp__hero, .addon-search__header');
      }

      function syncFor(pg) {
        if (pg.id === 'page-market' && pg.dataset.idea === 'q4') {
          statusBar.classList.add('status-bar--light');
          statusBar.style.background = 'var(--color-status-success)';
          return;
        }
        statusBar.style.background = '';
        var green = greenBandFor(pg);
        if (!green) {
          // Non-immersive page: light ground under the bar, dark glyphs.
          statusBar.classList.remove('status-bar--light');
          return;
        }
        // White glyphs while the green band still covers the top 54px.
        statusBar.classList.toggle('status-bar--light', green.offsetHeight - pg.scrollTop > 54);
      }

      document.querySelectorAll('.page').forEach(function (pg) {
        pg.addEventListener('scroll', function () {
          // Only the visible page drives the tint.
          if (pg.classList.contains('active')) syncFor(pg);
        }, { passive: true });
      });

      /* Exposed so routing can re-evaluate after a page swap, when
         scrollTop has just been reset to 0. */
      window.syncStatusBarTintNow = function () {
        var active = document.querySelector('.page.active');
        if (active) { syncFor(active); return; }
        /* NO ACTIVE PAGE, which happens on the document routes and on
           moment 5, where the lock screen replaces the whole device. The
           early `if (active)` guard used to leave the class exactly as
           the previous page set it, so arriving at moment 5 from moment 1
           kept white glyphs over the lock screen's own clock — two clocks
           in different colours. Fall back to dark, which is correct for
           the cream document routes, and the lock screen hides the bar
           behind its own gradient anyway. */
        statusBar.classList.remove('status-bar--light');
      };
    }

function storefrontPages() {
      var seen = [];
      document.querySelectorAll('.store-header').forEach(function (h) {
        var pg = h.closest('.page');
        if (pg && seen.indexOf(pg) === -1) seen.push(pg);
      });
      return seen;
    }

var toastTimer = null;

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

function buildStepper(qty, labelName) {
      var wrap = document.createElement('div');
      wrap.className = 'qty-stepper';
      wrap.setAttribute('data-zest-component', 'NumberStepper');
      wrap.setAttribute('data-zest-size', 'xs');

      var dec = document.createElement('button');
      dec.type = 'button';
      dec.className = 'card-stepper-dec';
      dec.setAttribute('aria-label', 'Remove one ' + labelName);
      dec.innerHTML = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="11" width="16" height="2" rx="1" fill="currentColor"/></svg>';

      var val = document.createElement('span');
      val.className = 'qty-val';
      val.textContent = qty;
      val.setAttribute('aria-hidden', 'true');

      var inc = document.createElement('button');
      inc.type = 'button';
      inc.className = 'card-stepper-inc';
      inc.setAttribute('aria-label', 'Add another ' + labelName);
      inc.innerHTML = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="11" width="16" height="2" rx="1" fill="currentColor"/><rect x="11" y="4" width="2" height="16" rx="1" fill="currentColor"/></svg>';

      wrap.appendChild(dec);
      wrap.appendChild(val);
      wrap.appendChild(inc);
      return wrap;
    }

function cartLines() {
      var lines = {};

      document.querySelectorAll('.order-card .order-card__item').forEach(function (item) {
        var q = item.querySelector('.order-card__qty');
        var qty = q ? (parseInt(q.textContent, 10) || 0) : 0;
        if (qty <= 0) return;
        lines[item.dataset.product] = {
          qty: qty,
          price: parseFloat(item.dataset.price) || 0,
          kind: item.dataset.kind === 'addon' ? 'addon' : 'meal'
        };
      });

      /* Make it a meal's starters and desserts. They are add-ons in the
         order and the card's count, total and add-on clause have to say so,
         but they get no tile either: the section below owns their steppers,
         and a tile up here would give one item two controls that could
         disagree. Keyed by slug, which is namespaced 'pms-' in the source
         and so cannot collide with a grid product. */
      if (window.MakeItAMeal && window.MakeItAMeal.cartItems) {
        window.MakeItAMeal.cartItems.forEach(function (item) {
          if (item.qty > 0) lines[item.slug] = { qty: item.qty, price: item.price, kind: 'addon' };
        });
      }

      /* NO FESTIVE HOOK ANY MORE. The shelf's bundle layout contributed one
         line here — $16.99 for four items whose tiles sum to $20.46, so
         counting the tiles would have left the order card's total
         contradicting the price the customer pressed. The bundle went on
         2026-09-24 and the rail's four tiles are .fav-card, which the pass
         below already counts by class, so the shelf needs nothing here. */

      function add(el, qty) {
        var key = el.dataset.product;
        if (!key || qty <= 0 || lines[key]) return;
        var variant = el.getAttribute('data-zest-variant');
        /* The .fav-card fallback asks "is this rail on a storefront", which
           was written as closest('#page-store-menu') while that was the only
           storefront. HP Peak is a second one, and an id test would have
           typed its Top rated and Double protein rails as ADD-ONS: wrong
           badge clause, wrong meals count. Derived from storefrontPages()
           instead, so it holds for the next clone too. */
        var kind = variant
          ? (variant === 'meal' ? 'meal' : 'addon')
          : (storefrontPages().indexOf(el.closest('.page')) !== -1 ? 'meal' : 'addon');
        lines[key] = { qty: qty, price: parseFloat(el.dataset.price) || 0, kind: kind };
      }

      document.querySelectorAll('.qty-stepper .qty-val').forEach(function (val) {
        var card = val.closest('[data-product]');
        if (card) add(card, parseInt(val.textContent, 10) || 0);
      });
      document.querySelectorAll('.fav-card.is-selected .fav-card__qty').forEach(function (q) {
        var card = q.closest('[data-product]');
        if (card) add(card, parseInt(q.textContent, 10) || 0);
      });
      /* FOURTH surface holding quantity: the HP Peak nested page's recipe
         cards. They carry data-product and data-zest-variant="meal", so
         add() types and prices them like any grid card. Deduped by product
         with everything else, and they get no order-card tile because they
         have no grid card for mirrorGridToOrderCard() to read. */
      document.querySelectorAll('.pip-recipe.is-selected .pip-recipe__qty').forEach(function (q) {
        var card = q.closest('[data-product]');
        if (card) add(card, parseInt(q.textContent, 10) || 0);
      });
      /* FIFTH surface: the Harry Potter Make it a meal card's add-on tiles.
         They are .tt-pms-tile borrowed from the archived card, so they are NOT
         .fav-card and the pass above does not see them — that swap is what cost
         this card the free wiring .fav-card gets. The shape is identical to the
         three passes above: a selected container carrying data-product and
         data-price, and a quantity element inside it.

         SCOPED TO .hp-mim on purpose. The archived module card renders
         .tt-pms-tile too, and its quantities reach the cart through
         window.MakeItAMeal.cartItems, so an unscoped query would count those
         tiles a second time whenever the archive was revealed. */
      document.querySelectorAll('.hp-mim [data-hpmim-tile].is-selected .tt-pms-stepper__qty').forEach(function (q) {
        var tile = q.closest('[data-product]');
        if (tile) add(tile, parseInt(q.textContent, 10) || 0);
      });

      return lines;
    }

function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2); }

function syncCartBadge() {
      var lines = cartLines();
      var total = 0, amount = 0, meals = 0, addons = 0;
      Object.keys(lines).forEach(function (k) {
        var l = lines[k];
        total += l.qty;
        amount += l.qty * l.price;
        if (l.kind === 'meal') { meals += l.qty; } else { addons += l.qty; }
      });

      /* THE TAB BAR BADGE IS GONE, removed on request 2026-09-24. The write
         that was here looked up #cartBadge and toggled .is-visible on it.
         `total` is still needed below by the Review order bars, the order
         card and the two storage keys, so the count itself stays; only the
         nav rendering of it went. See the comment on the Menu tab. */
      /* By class, not by id. There are now three Shop Add-ons screens
         (#page-market, #page-addons-categories and #page-addons-merch)
         and each carries its own bar with its own suffixed id, so an id
         lookup would have updated one and left the others showing a stale
         count, or hidden for good. */
      document.querySelectorAll('.market-bottom-bar .review-order-btn__badge').forEach(function (b) {
        b.textContent = total;
      });

      /* The market bottom bars only appear once something is in the
         order, matching the control. */
      document.querySelectorAll('.market-bottom-bar').forEach(function (bar) {
        bar.hidden = total === 0;
      });

      syncOrderCard(total, amount, meals, addons);

      /* 'cartTotal' is an ITEM COUNT despite the name. It predates the order
         card and other readers restore from it, so it keeps its meaning and
         the money goes under its own key rather than overloading that one. */
      ProtoStorage.set('cartTotal', total);
      ProtoStorage.set('cartAmount', amount.toFixed(2));
    }

function syncOrderCard(count, amount, meals, addons) {
      /* Plural-aware, and a clause with nothing in it is DROPPED rather than
         printed as "+ 0 add-ons": the line is meant to describe the order,
         and an order with no add-ons has nothing to say about them.
         Computed once, outside the loop: it does not vary by card. */
      var parts = [];
      if (meals) parts.push(meals + (meals === 1 ? ' meal' : ' meals'));
      if (addons) parts.push(addons + (addons === 1 ? ' add-on' : ' add-ons'));

      document.querySelectorAll('.order-card').forEach(function (card) {
        var badge = card.querySelector('.order-card__cart-badge');
        if (badge) {
          badge.textContent = count;
          badge.classList.toggle('is-visible', count > 0);
        }

        var totalEl = card.querySelector('.order-card__cart-total');
        if (totalEl) totalEl.textContent = money(amount);

        var summary = card.querySelector('.order-card__summary');
        if (summary) summary.textContent = parts.join(' + ');

        /* The button's own label, because its visible children are
           aria-hidden: read literally they come out as "5 $52.94". */
        var cartBtn = card.querySelector('.order-card__cart');
        if (cartBtn) {
          cartBtn.setAttribute('aria-label', count === 0
            ? 'Review order, your order is empty'
            : 'Review order, ' + parts.join(' and ') + ', total ' + money(amount));
        }

        var empty = card.querySelector('.order-card__empty');
        if (empty) empty.hidden = count > 0;

        var review = card.querySelector('.order-card__review');
        if (review) review.disabled = count === 0;
      });
    }

function cardRoot(el) {
      return el.closest('.product-card');
    }

function readableName(card) {
      var n = card.querySelector('.product-name, .fav-card__name');
      return n ? n.textContent.trim() : 'item';
    }

function selectGridCard(card, qty) {
      var btn = card.querySelector('.add-btn');
      if (!btn) {
        /* Already selected: just set the quantity. */
        var val = card.querySelector('.qty-stepper .qty-val');
        if (val) val.textContent = qty;
        mirrorMarketSurfaces(card, qty);
        return;
      }
      var stepper = buildStepper(qty, readableName(card));
      btn.parentElement.replaceChild(stepper, btn);
      card.classList.add('is-selected');
      wireStepper(stepper, card);
      mirrorGridToOrderCard(card, qty);
      /* No-op for every card but the two Shop Add-ons screens that are
         copies of each other. See mirrorMarketSurfaces(). Placed here
         rather than in handleAdd() so the order card's seeded add-ons
         reach the clone too: they are selected through this function. */
      mirrorMarketSurfaces(card, qty);
    }

function handleAdd(btn) {
      var card = cardRoot(btn);
      if (!card) return;
      var name = readableName(card);

      selectGridCard(card, 1);
      syncCartBadge();
      showToast(name + ' added to your order');
    }

function deselectGridCard(card) {
      var stepper = card.querySelector('.qty-stepper');
      if (!stepper) return;
      var name = readableName(card);

      var addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-btn stepper-plus';
      addBtn.setAttribute('data-zest-component', 'Button');
      addBtn.setAttribute('data-zest-variant', 'secondary');
      addBtn.setAttribute('aria-label', 'Add ' + name + ' to your order');
      addBtn.textContent = 'Add';
      addBtn.addEventListener('click', function () { handleAdd(addBtn); });

      stepper.parentElement.replaceChild(addBtn, stepper);
      card.classList.remove('is-selected');
      mirrorMarketSurfaces(card, 0);
    }

function wireStepper(stepper, card) {
      var dec = stepper.querySelector('.card-stepper-dec');
      var inc = stepper.querySelector('.card-stepper-inc');
      var val = stepper.querySelector('.qty-val');
      var name = readableName(card);

      inc.addEventListener('click', function () {
        var q = (parseInt(val.textContent, 10) || 0) + 1;
        val.textContent = q;
        mirrorGridToOrderCard(card, q);
        mirrorMarketSurfaces(card, q);
        syncCartBadge();
      });

      dec.addEventListener('click', function () {
        var q = (parseInt(val.textContent, 10) || 0) - 1;
        if (q <= 0) {
          /* Back to an Add button; the card leaves the selected state.
             No mirrorMarketSurfaces() here: deselectGridCard() ends with
             one, and a second call would only repeat it. */
          deselectGridCard(card);
          mirrorGridToOrderCard(card, 0);
          syncCartBadge();
          showToast(name + ' removed from your order');
          return;
        }
        val.textContent = q;
        mirrorGridToOrderCard(card, q);
        mirrorMarketSurfaces(card, q);
        syncCartBadge();
      });
    }

function initAddButtons() {
      document.querySelectorAll('.add-btn').forEach(function (btn) {
        btn.addEventListener('click', function () { handleAdd(btn); });
      });
    }

function initFavCards() {
      document.querySelectorAll('.fav-card').forEach(function (card) {
        var add = card.querySelector('.fav-card__add');
        var dec = card.querySelector('.fav-card__stepper-dec');
        var inc = card.querySelector('.fav-card__stepper-inc');
        var qty = card.querySelector('.fav-card__qty');
        if (!add || !dec || !inc || !qty) return;

        var nameEl = card.querySelector('.fav-card__name');
        var label = nameEl ? nameEl.textContent.trim() : 'item';

        function setQty(n) {
          if (n <= 0) {
            card.classList.remove('is-selected');
            qty.textContent = '1';
            showToast(label + ' removed from your order');
          } else {
            card.classList.add('is-selected');
            qty.textContent = String(n);
          }
          /* No-op for every rail but HP S3, whose five dishes also have a
             card on the nested campaign page. See mirrorHpSurfaces(). */
          mirrorHpSurfaces(card.dataset.product, n);
          /* No-op for every rail but the ones on the two copies of Shop
             Add-ons. See mirrorMarketSurfaces(). */
          mirrorMarketSurfaces(card, n);
          syncCartBadge();
        }

        add.addEventListener('click', function (e) {
          e.stopPropagation();
          setQty(1);
          showToast(label + ' added to your order');
        });
        inc.addEventListener('click', function (e) {
          e.stopPropagation();
          setQty((parseInt(qty.textContent, 10) || 0) + 1);
        });
        dec.addEventListener('click', function (e) {
          e.stopPropagation();
          setQty((parseInt(qty.textContent, 10) || 0) - 1);
        });
      });
    }

function orderCardRails() {
      return Array.prototype.slice.call(document.querySelectorAll('.order-card__carousel'));
    }

function orderCardTiles(product) {
      var sel = '.order-card__item[data-product="' + product + '"]';
      return orderCardRails().reduce(function (acc, rail) {
        return acc.concat(Array.prototype.slice.call(rail.querySelectorAll(sel)));
      }, []);
    }

function orderTileName(tile) {
      var n = tile.querySelector('.order-card__item-name');
      return n ? n.textContent.trim() : 'item';
    }

function orderTileSourceCard(tile) {
      var page = tile.dataset.source;
      if (!page) return null;
      return document.querySelector('#' + page + ' .product-card[data-product="' + tile.dataset.product + '"]');
    }

function orderTileSourceCards(tile) {
      var product = tile.dataset.product;
      if (!product) return [];
      var primary = orderTileSourceCard(tile);
      var cards = storefrontPages().reduce(function (acc, page) {
        var c = page.querySelector('.product-card[data-product="' + product + '"]');
        return c ? acc.concat([c]) : acc;
      }, []);
      /* A seeded tile has no source and so no primary; it still clears the
         storefront grids, because a selected card with no tile is the same
         drift in the other direction. */
      if (primary && cards.indexOf(primary) === -1) cards.push(primary);
      return cards;
    }

function buildOrderTile(card, qty) {
      var product = card.dataset.product;
      var name = readableName(card);
      var img = card.querySelector('.img-wrap img');
      var variant = card.getAttribute('data-zest-variant');

      var page = card.closest('.page');

      var tile = document.createElement('article');
      tile.className = 'order-card__item';
      tile.dataset.product = product;
      tile.dataset.kind = variant === 'meal' ? 'meal' : 'addon';
      tile.dataset.price = card.dataset.price || '0';
      if (page) tile.dataset.source = page.id;

      /* The source's stroked plus and minus (design-system/icons.js), same
         as the seeded tiles in the markup. */
      var minus = '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      var plus = '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

      tile.innerHTML =
        '<div class="order-card__item-img">' +
          '<img src="' + (img ? img.getAttribute('src') : '') + '" alt="' + name + '">' +
          '<div class="order-card__stepper" role="group" aria-label="' + name + ' quantity">' +
            '<button type="button" class="order-card__step-btn order-card__dec" aria-label="Decrease ' + name + '">' + minus + '</button>' +
            '<span class="order-card__qty">' + qty + '</span>' +
            '<button type="button" class="order-card__step-btn order-card__inc" aria-label="Increase ' + name + '">' + plus + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="order-card__item-body">' +
          '<div class="order-card__item-name">' + name + '</div>' +
          '<div class="order-card__item-price"><span>' + money(parseFloat(card.dataset.price) || 0) + '</span></div>' +
        '</div>';

      wireOrderTile(tile);
      return tile;
    }

function mirrorGridToOrderCard(card, qty) {
      var rails = orderCardRails();
      if (!rails.length || !card.dataset.product) return;
      if (card.getAttribute('data-zest-variant') !== 'meal') return;

      var existing = orderCardTiles(card.dataset.product);

      if (qty <= 0) {
        existing.forEach(function (t) { t.remove(); });
        return;
      }

      if (existing.length) {
        existing.forEach(function (tile) {
          var q = tile.querySelector('.order-card__qty');
          if (q) q.textContent = qty;
          /* Claim the tile for this card even when the tile already existed.
             A SEEDED tile has no source, so adding the same meal from the grid
             would otherwise leave the tile unable to clear the card it is now
             standing for, and removing it would drop the tile while the card
             stayed selected. */
          var page = card.closest('.page');
          if (page) tile.dataset.source = page.id;
        });
      }

      /* Rails that do NOT already hold this product get a fresh tile. Tested
         per rail rather than on `existing.length` overall, so a product tiled
         on one card and missing from the other converges instead of staying
         half-mirrored. */
      rails.forEach(function (rail) {
        if (rail.querySelector('.order-card__item[data-product="' + card.dataset.product + '"]')) return;
        rail.appendChild(buildOrderTile(card, qty));
      });
    }

function wireOrderTile(tile) {
      var dec = tile.querySelector('.order-card__dec');
      var inc = tile.querySelector('.order-card__inc');
      var qtyEl = tile.querySelector('.order-card__qty');
      if (!dec || !inc || !qtyEl) return;

      var name = orderTileName(tile);

      function write(n) {
        var sources = orderTileSourceCards(tile);
        /* Both cards' tiles for this product, resolved BEFORE the removal
           below so the twin is still findable. Includes `tile` itself. */
        var twins = orderCardTiles(tile.dataset.product);
        if (twins.indexOf(tile) === -1) twins.push(tile);

        if (n <= 0) {
          /* Every copy goes, not just the one that was tapped. A twin left
             behind on the other storefront's card would put the meal straight
             back into cartLines() on the next sync, so the tile would
             reappear at the next add and the toast would have lied. */
          twins.forEach(function (t) { t.remove(); });
          /* MUST come with the tile. cartLines() dedupes by product and lets
             the tile win, so a source card left selected after its tile was
             removed would silently take over the count again: the tile would
             vanish while the badge, the total and the meals/add-ons line all
             stood still. */
          sources.forEach(deselectGridCard);
          syncCartBadge();
          showToast(name + ' removed from your order');
          return;
        }

        twins.forEach(function (t) {
          var q = t.querySelector('.order-card__qty');
          if (q) q.textContent = n;
        });
        sources.forEach(function (source) {
          var val = source.querySelector('.qty-stepper .qty-val');
          /* Only follows a card that is ALREADY selected. The five seeded
             items are in the order without any card having been touched, and
             silently selecting one here would put a stepper on a card the
             customer never added. */
          if (val) val.textContent = n;
        });
        syncCartBadge();
      }

      inc.addEventListener('click', function () { write((parseInt(qtyEl.textContent, 10) || 0) + 1); });
      dec.addEventListener('click', function () { write((parseInt(qtyEl.textContent, 10) || 0) - 1); });
    }

var MARKET_PAGE_IDS = ['page-market', 'page-market-q4'];

var mirroringMarket = false;

function mirrorMarketSurfaces(card, qty) {
      if (mirroringMarket || !card || !card.dataset.product) return;
      var page = card.closest('.page');
      if (!page || MARKET_PAGE_IDS.indexOf(page.id) === -1) return;
      var isGrid = card.classList.contains('product-card');
      var isRail = card.classList.contains('fav-card');
      if (!isGrid && !isRail) return;

      mirroringMarket = true;
      try {
        MARKET_PAGE_IDS.forEach(function (id) {
          if (id === page.id) return;
          var twinPage = document.getElementById(id);
          if (!twinPage) return;
          var sel = (isGrid ? '.product-card' : '.fav-card') +
                    '[data-product="' + card.dataset.product + '"]';
          twinPage.querySelectorAll(sel).forEach(function (twin) {
            if (isGrid) {
              if (qty > 0) selectGridCard(twin, qty); else deselectGridCard(twin);
              return;
            }
            var q = twin.querySelector('.fav-card__qty');
            twin.classList.toggle('is-selected', qty > 0);
            /* Back to '1', not '0', for the reason mirrorHpSurfaces()
               records: the stepper is hidden at zero and shows pre-filled
               at 1 on the next add, so a stale '0' would flash. */
            if (q) q.textContent = qty > 0 ? String(qty) : '1';
          });
        });
      } finally {
        mirroringMarket = false;
      }
    }

function initMarketChips() {
      document.querySelectorAll('.market-category-row[role="tablist"]').forEach(function (row) {
        var chips = row.querySelectorAll('.market-chip');
        if (!chips.length) return;
        var group = row.dataset.chipGroup || '';
        var key = group ? 'marketCategory:' + group : 'marketCategory';

        function select(chip) {
          chips.forEach(function (c) {
            c.classList.remove('active');
            /* aria-selected stays PRESENT on every chip, set to false,
               rather than being removed from the inactive ones. A tab
               without aria-selected is announced as a plain button. */
            c.setAttribute('aria-selected', 'false');
          });
          chip.classList.add('active');
          chip.setAttribute('aria-selected', 'true');
        }

        chips.forEach(function (chip) {
          chip.addEventListener('click', function () {
            select(chip);
            ProtoStorage.set(key, chip.textContent.trim());
          });
        });

        var saved = ProtoStorage.get(key, null);
        if (saved) {
          chips.forEach(function (c) {
            if (c.textContent.trim() === saved) select(c);
          });
        }
      });
    }

// The Market fixture uses the same product data and images as the pantry prototype.
function addMarketProducts() {
  var grid = document.querySelector('#page-market .store-grid');
  var imageRoot = '../assets/images/pantry-q1/';
  var products = [
    ['bagelista-bagels', 'Bagelista Everything Bagels', '4 servings', 6.99, 'bagelista-everything-bagels.png', 'breakfasts'],
    ['cinnamon-crumb-muffins', 'Cinnamon Crumb Cake Muffins', '4 servings', 7.49, 'cinnamon-crumb-muffins.jpg', 'breakfasts desserts'],
    ['blueberry-oatmeal', 'Mylk Labs Blueberry Oatmeal', '2 servings', 5.99, 'blueberry-oatmeal.jpg', 'breakfasts'],
    ['spinach-feta-egg-bites', 'Spinach & Feta Egg Bites', '2 egg bites', 5.49, 'spinach-feta-egg-bites.jpg', 'breakfasts'],
    ['honey-mustard-chicken-wrap', 'Honey Mustard Chicken Salad Wrap', '2 servings', 9.99, 'lunch-honey-mustard-wrap.jpg', 'lunch'],
    ['curried-chicken-wraps', 'Curried Chicken Salad Wraps', 'With golden raisins and carrots', 9.99, 'lunch-curried-chicken-wrap.jpg', 'lunch'],
    ['chicken-noodle-soup', 'Chicken Noodle Soup & Parker Roll', '2–3 servings', 8.99, 'lunch-chicken-noodle-soup.jpeg', 'lunch'],
    ['grilled-cheese-tomato-soup', 'Cheddar Grilled Cheese & Creamy Tomato Soup', '4 servings', 12.99, 'lunch-grilled-cheese-soup.jpg', 'lunch'],
    ['salted-pretzel-bites', 'Salted Pretzel Bites', '2–3 servings', 5.99, 'quick-pretzel-bites.jpeg', 'appetizers'],
    ['vegetable-samosas', 'Vegetable Samosas', '6 samosas', 6.99, 'quick-vegetable-samosas.jpeg', 'appetizers']
  ];
  if (new URLSearchParams(location.search).get('categories') === 'grocery') {
    // Reuse the pantry prototype's sourced fixtures; prices are illustrative.
    products.push(
      // https://www.hellofresh.com/recipes/market/chicken-cutlets-5ffde20e8ec13123ad1b83ef
      ['chicken-cutlets', 'Chicken Cutlets', '', 8.99, 'images/chicken-cutlets.jpg', 'meat-seafood'],
      // https://www.hellofresh.com/recipes/market/add-on-salmon-skin-on-10-ounce-oz-68d651e49ed4d6794189dcb8
      ['atlantic-salmon', 'Atlantic Salmon Fillets', '10 oz', 10.99, 'images/atlantic-salmon.jpeg', 'meat-seafood'],
      ['avocado', 'Avocado 140g', '', 2.49, 'avocado-140g.png', 'fresh-produce'],
      ['peanut-butter', 'Peanut Butter', '16 oz', 4.99, 'peanut-butter.jpg', 'pantry-staples'],
      ['granola', 'Purely Elizabeth Original Ancient Grain Granola', '2 bags', 8.99, 'purely-elizabeth-granola.jpg', 'pantry-staples breakfast-grocery snacks'],
      ['olive-oil', 'Olive Oil', '5 oz', 5.99, 'olive-oil.jpg', 'pantry-staples'],
      ['marinara-sauce', 'Marinara Sauce', '14 oz', 4.49, 'marinara-sauce.jpg', 'pantry-staples sauces-seasonings'],
      ['seasoning-combo', 'Seasoning Combo Pack', '3 packs', 4.99, 'seasoning-combo.jpg', 'sauces-seasonings'],
      ['southwest-spice', 'Southwest Spice Blend', '3 packs', 3.49, 'southwest-spice.jpg', 'sauces-seasonings'],
      ['fry-seasoning', 'Fry Seasoning', '3 packs', 3.49, 'fry-seasoning.jpg', 'sauces-seasonings'],
      ['tuscan-heat', 'Tuscan Heat Spice', '3 packs', 3.49, 'tuscan-heat.jpg', 'sauces-seasonings']
    );
  } else {
    // Shared pantry fixtures also appear in the general Market assortment.
    products.push(
      ['avocado', 'Avocado 140g', '', 2.49, 'avocado-140g.png', 'beyond-box'],
      ['peanut-butter', 'Peanut Butter', '16 oz', 4.99, 'peanut-butter.jpg', 'beyond-box'],
      ['granola', 'Purely Elizabeth Original Ancient Grain Granola', '2 bags | 8 servings', 8.99, 'purely-elizabeth-granola.jpg', 'beyond-box breakfasts'],
      ['olive-oil', 'Olive Oil', '5 oz', 5.99, 'olive-oil.jpg', 'beyond-box'],
      ['marinara-sauce', 'Marinara Sauce', '14 oz', 4.49, 'marinara-sauce.jpg', 'beyond-box']
    );
  }
  products.forEach(function (product) {
    var card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.zestComponent = 'Card';
    card.dataset.zestVariant = 'addon';
    card.dataset.product = product[0];
    card.dataset.price = product[3].toFixed(2);
    card.dataset.categories = product[5];
    var imageWrap = document.createElement('div');
    imageWrap.className = 'img-wrap';
    var image = document.createElement('img');
    image.src = product[4].indexOf('/') !== -1 ? product[4] : imageRoot + product[4];
    image.alt = product[1];
    image.loading = 'lazy';
    imageWrap.appendChild(image);
    var body = document.createElement('div');
    body.className = 'card-body';
    var name = document.createElement('div');
    name.className = 'product-name';
    name.textContent = product[1];
    var meta = document.createElement('div');
    meta.className = 'product-meta';
    var subtitle = document.createElement('span');
    subtitle.textContent = product[2];
    meta.appendChild(subtitle);
    body.append(name, meta);
    var footer = document.createElement('div');
    footer.className = 'card-footer';
    var price = document.createElement('span');
    price.className = 'addon-price';
    price.textContent = '$' + product[3].toFixed(2);
    var add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-btn stepper-plus';
    add.setAttribute('aria-label', 'Add ' + product[1] + ' to order');
    add.dataset.zestComponent = 'Button';
    add.dataset.zestVariant = 'secondary';
    add.textContent = 'Add';
    footer.append(price, add);
    card.append(imageWrap, body, footer);
    grid.appendChild(card);
  });
}

function initMarketProductFilters() {
  var page = document.getElementById('page-market');
  var chips = page.querySelectorAll('.market-chip');
  var cards = page.querySelectorAll('.store-grid .product-card');
  var empty = document.getElementById('marketEmptyState');
  var categories = {
    'Weekly Deals': 'deals', 'New & Bestsellers': 'new-best',
    'Appetizers & More': 'appetizers', 'Breakfasts': 'breakfasts',
    'Desserts': 'desserts', 'Lunch': 'lunch', 'Proteins': 'proteins',
    'Healthy Dog Food': 'dog-food', 'Beyond the Box': 'beyond-box'
  };
  var grocery = new URLSearchParams(location.search).get('categories') === 'grocery';
  if (grocery) categories = {
    'Fresh produce': 'fresh-produce', 'Meat & seafood': 'meat-seafood',
    'Pantry staples': 'pantry-staples', 'Breakfast': 'breakfast-grocery',
    'Quick lunches': 'quick-lunches', 'Sides & appetizers': 'sides-appetizers',
    'Snacks': 'snacks', 'Desserts & treats': 'desserts-grocery',
    'Sauces & seasonings': 'sauces-seasonings'
  };
  var existing = {
    'truffle-spinach-dip': 'deals appetizers', 'mac-and-cheese': 'deals new-best appetizers',
    'honey-butter-cornbread': 'deals appetizers', 'buffalo-chicken-wings': 'new-best appetizers proteins',
    'garlic-bread': 'deals appetizers', 'bbq-pulled-pork': 'new-best proteins',
    'mini-cheesecake': 'new-best desserts', 'wing-sampler': 'new-best appetizers proteins',
    'cinnamon-rolls': 'new-best breakfasts desserts', 'chocolate-chip-cookie-skillet': 'deals desserts'
  };
  cards.forEach(function (card) { if (existing[card.dataset.product]) card.dataset.categories = existing[card.dataset.product]; });
  if (grocery) cards.forEach(function (card) {
    var tags = (card.dataset.categories || '').split(' ');
    if (tags.indexOf('breakfasts') !== -1) tags.push('breakfast-grocery');
    if (tags.indexOf('lunch') !== -1) tags.push('quick-lunches');
    if (tags.indexOf('appetizers') !== -1) tags.push('sides-appetizers');
    if (tags.indexOf('desserts') !== -1) tags.push('desserts-grocery');
    if (['buffalo-chicken-wings', 'bbq-pulled-pork', 'wing-sampler'].indexOf(card.dataset.product) !== -1) tags.push('meat-seafood');
    if (['salted-pretzel-bites', 'vegetable-samosas'].indexOf(card.dataset.product) !== -1) tags.push('snacks');
    card.dataset.categories = tags.join(' ');
  });
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var wasSelected = chip.getAttribute('aria-selected') === 'true';
      var selected = wasSelected ? null : categories[chip.textContent.trim()];
      var count = 0;
      chips.forEach(function (item) {
        var active = item === chip && !wasSelected;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      cards.forEach(function (card) {
        var matches = !selected || (card.dataset.categories || '').split(' ').indexOf(selected) !== -1;
        card.hidden = !matches;
        if (matches) count++;
      });
      empty.hidden = count > 0;
    });
  });
}

var MARKET_FILTER_GROUPS = [
      { name: 'Dietary preferences', options: ['Protein Boost', 'Vegetarian', 'Gluten-Free Friendly', 'Calorie Smart', 'Vegan', 'Carb Smart'] },
      /* "Nut-Free", not "Nuts", so all four read as exclusions like
         their neighbours. The rest are Amanda's list verbatim. */
      { name: 'Ingredients to avoid', options: ['Pork-Free', 'Dairy-Free', 'Wheat-Free', 'Nut-Free'] }
    ];

var marketFilterState = {};

var marketFilterOpener = null;

function marketFilterEls() {
      return {
        sheet: document.getElementById('marketFilterSheet'),
        backdrop: document.getElementById('marketFilterBackdrop'),
        body: document.getElementById('marketFilterBody')
      };
    }

function marketFilterCount() { return Object.keys(marketFilterState).length; }

function renderMarketFilterBody() {
      var el = marketFilterEls();
      if (!el.body) return;

      var html = '';
      MARKET_FILTER_GROUPS.forEach(function (group) {
        html += '<div class="cat-sheet__axis">';
        html += '<p class="cat-sheet__axis-name">' + group.name + '</p>';
        html += '<div class="cat-sheet__pills">';
        group.options.forEach(function (opt) {
          /* aria-pressed, not aria-selected: toggles, not tabs. Multi, so
             nothing clears its neighbours. */
          html += '<button type="button" class="cat-sheet__pill" aria-pressed="' +
                  (marketFilterState[opt] ? 'true' : 'false') + '"' +
                  ' data-value="' + opt + '">' + opt + '</button>';
        });
        html += '</div></div>';
      });
      el.body.innerHTML = html;

      el.body.querySelectorAll('.cat-sheet__pill').forEach(function (pill) {
        pill.addEventListener('click', function () {
          var val = pill.dataset.value;
          var on = pill.getAttribute('aria-pressed') === 'true';
          pill.setAttribute('aria-pressed', on ? 'false' : 'true');
          if (on) { delete marketFilterState[val]; }
          else { marketFilterState[val] = true; }
        });
      });
    }

function openMarketFilterSheet(btn) {
      var el = marketFilterEls();
      if (!el.sheet) return;
      marketFilterOpener = btn || null;
      renderMarketFilterBody();
      el.sheet.hidden = false;
      el.backdrop.hidden = false;
      /* Next frame, so the transform transition has a start value to
         move from. Same as openCatSheet(). */
      requestAnimationFrame(function () {
        el.sheet.classList.add('is-open');
        el.backdrop.classList.add('is-open');
      });
    }

function closeMarketFilterSheet() {
      var el = marketFilterEls();
      /* Guarded on hidden, not just on existence: this is also called by
         syncMarketFilterButton() when the variant flips back to baseline,
         which happens far more often than the sheet is open. Without the
         guard every variant switch would queue a timeout and steal focus
         back to a button nobody touched. */
      if (!el.sheet || el.sheet.hidden) return;
      el.sheet.classList.remove('is-open');
      el.backdrop.classList.remove('is-open');
      setTimeout(function () {
        el.sheet.hidden = true;
        el.backdrop.hidden = true;
      }, 240);
      /* preventScroll: the button sits in a horizontally scrolling chip
         row, so returning focus can scroll that row to "reveal" a control
         already on screen. */
      if (marketFilterOpener) marketFilterOpener.focus({ preventScroll: true });
      marketFilterOpener = null;
    }

function syncMarketFilterButton() {
      var page = document.getElementById('page-market');
      if (!page) return;
      var btn = page.querySelector('.market-category-row [data-opens-market-filter]');
      if (!btn) return;
      /* 'q4' is the picker's own value, the same string the CSS gates the
         rails on at #page-market[data-idea="q4"]. Read from the attribute
         rather than from the radio, so the button follows what is
         rendered even if the picker is restored from storage. */
      var live = page.dataset.idea === 'q4';
      btn.disabled = !live;
      /* Says WHY it is unavailable. "Filter add-ons, unavailable" alone
         reads as a broken control; naming the variant makes the absence
         the point, which is what the baseline is for. */
      btn.setAttribute('aria-label', live ? 'Filter add-ons' : 'Filter add-ons, unavailable on the baseline');
      /* Switching to baseline with the sheet open would leave a filter
         sheet over a screen whose filter button is greyed out. */
      if (!live) closeMarketFilterSheet();
    }

function syncMarketCategoryRow() {
      var page = document.getElementById('page-market');
      if (!page) return;
      var row = page.querySelector('.market-category-row');
      if (!row) return;
      if (page.dataset.idea === 'q4') {
        row.removeAttribute('role');
        row.removeAttribute('aria-label');
      } else {
        row.setAttribute('role', 'tablist');
        row.setAttribute('aria-label', 'Add-on categories');
      }
    }

function initMarketFilterSheet() {
      var el = marketFilterEls();
      if (!el.sheet) return;

      document.querySelectorAll('[data-opens-market-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () { openMarketFilterSheet(btn); });
      });

      var close = document.getElementById('marketFilterClose');
      var reset = document.getElementById('marketFilterReset');
      var apply = document.getElementById('marketFilterApply');

      if (close) close.addEventListener('click', closeMarketFilterSheet);
      if (el.backdrop) el.backdrop.addEventListener('click', closeMarketFilterSheet);

      /* Clears the state and re-renders from it, rather than walking the
         DOM and unpressing pills. One source of truth, so a reset cannot
         leave a pill looking selected with nothing behind it. */
      if (reset) reset.addEventListener('click', function () {
        marketFilterState = {};
        renderMarketFilterBody();
      });

      if (apply) apply.addEventListener('click', function () {
        var n = marketFilterCount();
        closeMarketFilterSheet();
        /* Says plainly that the grid is unchanged, the same way the
           category sheet does. Without it a reviewer picks Vegan, taps
           View results, sees the same cards and reads the prototype as
           broken rather than as deliberately not filtering an
           illustrative assortment.

           THAT SUFFIX IS GONE. "· grid not filtered" was prototype
           commentary in a customer-facing toast, removed on request
           2026-09-24 along with four other on-screen notes. The toast now
           reports only what was set. Nothing in the UI explains the
           prototype to a reviewer any more; that belongs in the README. */
        showToast(n ? n + ' filter' + (n > 1 ? 's' : '') + ' set'
                    : 'Filters cleared');
      });

      /* Esc closes, like any modal. Separate listener from the category
         sheet's: each closes only its own, so a stray Esc cannot shut a
         sheet that was never open. */
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (!el.sheet.hidden) closeMarketFilterSheet();
      });
    }

function buildMomentLaneCard(item) {
      var card = document.createElement('article');
      card.className = 'fav-card';
      card.dataset.product = item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      card.dataset.price = item.price.toFixed(2);
      var alt = item.name;
      card.innerHTML =
        '<div class="fav-card__img">' +
          '<img src="images/' + item.img + '" alt="' + alt + '" loading="lazy">' +
          '<button type="button" class="fav-card__add stepper-plus" aria-label="Add ' + alt + ' to order" data-zest-component="Button" data-zest-variant="secondary">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg"><path d="M12 5v14M5 12h14"/></svg>' +
          '</button>' +
          '<div class="fav-card__stepper" role="group" aria-label="Quantity" data-zest-component="NumberStepper" data-zest-size="xs">' +
            '<button type="button" class="fav-card__stepper-dec" aria-label="Remove one ' + alt + '"><svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M3 7h10v2H3z"/></svg></button>' +
            '<span class="fav-card__qty" aria-hidden="true">1</span>' +
            '<button type="button" class="fav-card__stepper-inc" aria-label="Add another ' + alt + '"><svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M7 3h2v4h4v2H9v4H7V9H3V7h4z"/></svg></button>' +
          '</div>' +
        '</div>' +
        '<div class="fav-card__body">' +
          '<span class="fav-card__name">' + item.name + '</span>' +
          '<span class="fav-card__price">$' + item.price.toFixed(2) + '</span>' +
        '</div>';
      return card;
    }

function fillMomentLane(id, items) {
      var el = document.getElementById(id);
      if (!el || el.children.length) return;
      items.forEach(function (it) { el.appendChild(buildMomentLaneCard(it)); });
    }

var addonSearchOpener = null;

function openAddonSearch(trigger) {
      var page = document.getElementById('page-addon-search');
      if (!page) return;
      addonSearchOpener = trigger || null;
      showPage('page-addon-search');
      /* The green band starts at y=0 here, so the clock has to go white.
         initStatusBarTint() lists .addon-search__header for exactly
         this; the call re-reads whichever page is now active. */
      if (typeof window.syncStatusBarTintNow === 'function') window.syncStatusBarTintNow();
      var back = page.querySelector('[data-closes-addon-search]');
      /* preventScroll like every other focus() in this file: .screen is
         overflow:hidden, and focusing into it can shift the box with no
         way for a user to shift it back. */
      if (back) back.focus({ preventScroll: true });
    }

function closeAddonSearch() {
      /* THE OVERLAY WINS OVER THE ROUTE, when one is open. Search can now
         be opened from #page-market-q4, which is not a route: deriving the
         return page from the live section alone would drop a reviewer who
         opened search from the clone back onto the storefront underneath
         it, with the overlay attribute still set and the frame showing a
         screen they did not ask for. The route is still what decides it in
         every other case, which is all the comment above describes. */
      if (document.documentElement.getAttribute('data-storefront-overlay') === 'market' &&
          document.getElementById('page-market-q4')) {
        showPage('page-market-q4');
        if (typeof window.syncStatusBarTintNow === 'function') window.syncStatusBarTintNow();
        if (addonSearchOpener) {
          addonSearchOpener.focus({ preventScroll: true });
          addonSearchOpener = null;
        }
        return;
      }
      var conf = SECTIONS[currentSection()];
      showPage(conf && conf.page);
      if (typeof window.syncStatusBarTintNow === 'function') window.syncStatusBarTintNow();
      /* The rails and carousels on the page being restored were
         display:none a frame ago, so anything measured while search was
         up came back 0 wide. */
      syncAllScrollers();
      if (addonSearchOpener) {
        addonSearchOpener.focus({ preventScroll: true });
        addonSearchOpener = null;
      }
    }

function initAddonSearch() {
      document.querySelectorAll('[data-opens-addon-search]').forEach(function (btn) {
        btn.addEventListener('click', function () { openAddonSearch(btn); });
      });
      document.querySelectorAll('[data-closes-addon-search]').forEach(function (btn) {
        btn.addEventListener('click', closeAddonSearch);
      });
      /* Esc leaves, as it does on the filter sheet. This screen covers
         the whole frame and hides the tab bar, so a keyboard user who
         opened it needs an exit that is not a hunt for one button. */
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var page = document.getElementById('page-addon-search');
        if (page && page.classList.contains('active')) closeAddonSearch();
      });
    }

function mirrorHpSurfaces() {}

function syncAllScrollers() {
      document.querySelectorAll('.premium-section').forEach(function (s) {
        if (typeof s._syncPremiumNav === 'function') s._syncPremiumNav();
      });
      document.querySelectorAll('[data-pdpc-nav]').forEach(function (n) {
        if (typeof n._syncPdpcNav === 'function') n._syncPdpcNav();
      });
    }

var UPSELL_RAIL_ITEMS = {
      /* Editorial lanes first, in the order Amanda listed. Worth noting
         against the category page's argument: a row there IS a category,
         so membership is learnable. These first two are editorial cuts,
         so theirs is not. Putting both kinds in one stack is the
         variant's own choice, not an oversight. */
      deals: [
        { img: 'market-garlic-bread.jpg',            name: 'Garlic Bread',              price: 3.99 },
        { img: 'market-mashed-potatoes.jpg',         name: 'Creamy Mashed Potatoes',    price: 3.49 },
        { img: 'market-honey-butter-cornbread.jpg',  name: 'Honey Butter Cornbread',    price: 4.99 },
        { img: 'market-mac-and-cheese.jpg',          name: 'White Cheddar Mac & Cheese', price: 6.99 }
      ],
      /* Bestseller order is the grid's own data-sort-bestseller: wings 1,
         pulled pork 2, mac 3. "New" has no flag in the fixture, so the
         two newest-looking items lead the rail rather than carrying a
         badge that would claim a recency the data cannot support. */
      newBest: [
        { img: 'market-wing-sampler.jpg',            name: 'Wing Sampler',              price: 10.99 },
        { img: 'market-buffalo-chicken-wings.jpg',   name: 'Cajun-Style Chicken Wings', price: 8.99 },
        { img: 'market-bbq-pulled-pork.jpg',         name: 'BBQ Pulled Pork',           price: 9.99 },
        { img: 'market-mac-and-cheese.jpg',          name: 'White Cheddar Mac & Cheese', price: 6.99 }
      ],
      /* Real assortment. These four carry appetizers in data-filters on
         the grid, so this rail is the only one whose membership is true. */
      appetizers: [
        { img: 'market-truffle-spinach-dip.jpg',     name: 'Black Truffle Spinach Artichoke Dip', price: 7.99 },
        { img: 'market-garlic-bread.jpg',            name: 'Garlic Bread',              price: 3.99 },
        { img: 'market-buffalo-chicken-wings.jpg',   name: 'Cajun-Style Chicken Wings', price: 8.99 },
        { img: 'market-honey-butter-cornbread.jpg',  name: 'Honey Butter Cornbread',    price: 4.99 }
      ],
      /* INVENTED. Nothing in the fixture is breakfast. Names are drawn
         from the US menu's real breakfast subcategories (breakfast-kits,
         breakfast-essentials, breakfast-bakery) so they are at least
         plausible; the photos are borrowed and do not match. */
      breakfasts: [
        { img: 'market-cinnamon-roll.jpg',           name: 'Cinnamon Rolls',            price: 4.49 },
        { img: 'market-honey-butter-cornbread.jpg',  name: 'Buttermilk Pancake Kit',    price: 5.99 },
        { img: 'market-chocolate-chip-cookie-skillet.jpg', name: 'Blueberry Muffins',   price: 4.99 },
        { img: 'market-bbq-pulled-pork.jpg',         name: 'Breakfast Sausage Links',   price: 6.49 }
      ],
      /* Real: cheesecake and the cookie skillet both carry desserts. The
         cinnamon rolls are the honest ambiguity the audit names — a
         pastry sits under Breakfasts or Desserts and the label does not
         say, which is why this rail and Breakfasts share them. */
      desserts: [
        { img: 'market-mini-cheesecake.jpg',         name: 'Mini Cheesecakes',          price: 5.49 },
        { img: 'market-chocolate-chip-cookie-skillet.jpg', name: 'Chocolate Chip Cookie Skillet', price: 3.99 },
        { img: 'market-cinnamon-roll.jpg',           name: 'Cinnamon Rolls',            price: 4.49 },
        { img: 'market-honey-butter-cornbread.jpg',  name: 'Honey Butter Cornbread',    price: 4.99 }
      ],
      /* INVENTED, names from the real lunch subcategories
         (lunch-sandwiches-salads, lunch-ready-meals). Photos borrowed. */
      lunch: [
        { img: 'market-mac-and-cheese.jpg',          name: 'Chicken Caesar Wrap',       price: 7.49 },
        { img: 'market-bbq-pulled-pork.jpg',         name: 'BBQ Pulled Pork Sandwich',  price: 8.49 },
        { img: 'market-truffle-spinach-dip.jpg',     name: 'Southwest Chicken Salad',   price: 7.99 },
        { img: 'market-buffalo-chicken-wings.jpg',   name: 'Buffalo Chicken Bowl',      price: 8.99 }
      ],
      /* Real: all four carry protein in the grid's data-filters. Titled
         "Proteins" as Amanda listed it, where the production chip and the
         category page both read "Protein". Left as briefed rather than
         silently corrected, but the singular is what ships today. */
      proteins: [
        { img: 'market-bbq-pulled-pork.jpg',         name: 'BBQ Pulled Pork',           price: 9.99 },
        { img: 'market-buffalo-chicken-wings.jpg',   name: 'Cajun-Style Chicken Wings', price: 8.99 },
        { img: 'market-wing-sampler.jpg',            name: 'Wing Sampler',              price: 10.99 },
        { img: 'market-mac-and-cheese.jpg',          name: 'White Cheddar Mac & Cheese', price: 6.99 }
      ],
      /* FULLY INVENTED, and the worst photo mismatch in the file: these
         are meat and side photos standing in for dog bowls. The category
         page leaves this row empty for exactly this reason. Populated
         here only because this variant is being read for rail count and
         scroll depth. Do not screenshot a single card from this rail. */
      dogFood: [
        { img: 'market-bbq-pulled-pork.jpg',         name: 'Chicken & Rice Dog Bowl',   price: 6.99 },
        { img: 'market-mashed-potatoes.jpg',         name: 'Beef & Sweet Potato Bowl',   price: 7.49 },
        { img: 'market-mac-and-cheese.jpg',          name: 'Turkey & Pumpkin Bowl',      price: 6.99 },
        { img: 'market-garlic-bread.jpg',            name: 'Salmon Training Treats',     price: 4.99 }
      ],
      /* FULLY INVENTED. Nobody can say what this category holds — that is
         listed as blocking in the working doc — so these four are a guess
         at non-food, and the guess is the thing to argue with. Empty on
         the category page for the same reason. */
      beyondBox: [
        { img: 'market-garlic-bread.jpg',            name: 'Reusable Produce Bags',     price: 8.99 },
        { img: 'market-truffle-spinach-dip.jpg',     name: 'Olive Oil & Vinegar Set',   price: 10.99 },
        { img: 'market-mashed-potatoes.jpg',         name: 'Everyday Spice Trio',       price: 9.49 },
        { img: 'market-mini-cheesecake.jpg',         name: 'HelloFresh Tote',           price: 5.99 }
      ]
    };

function populateUpsellRails() {
      fillMomentLane('upsellRailDeals',      UPSELL_RAIL_ITEMS.deals);
      fillMomentLane('upsellRailNewBest',    UPSELL_RAIL_ITEMS.newBest);
      fillMomentLane('upsellRailAppetizers', UPSELL_RAIL_ITEMS.appetizers);
      fillMomentLane('upsellRailBreakfasts', UPSELL_RAIL_ITEMS.breakfasts);
      fillMomentLane('upsellRailDesserts',   UPSELL_RAIL_ITEMS.desserts);
      fillMomentLane('upsellRailLunch',      UPSELL_RAIL_ITEMS.lunch);
      fillMomentLane('upsellRailProteins',   UPSELL_RAIL_ITEMS.proteins);
      fillMomentLane('upsellRailDogFood',    UPSELL_RAIL_ITEMS.dogFood);
      fillMomentLane('upsellRailBeyondBox',  UPSELL_RAIL_ITEMS.beyondBox);
    }

function renderIdeaIntoTarget(targetId, ideaValue) {
      var target = document.getElementById(targetId);
      if (!target) return;

      /* THE ONLY WRITER of [data-idea]. Everything visual keys off this
         one attribute in CSS, so a variant cannot half-apply: there is
         no state in which Q4's rails show above a baseline that is also
         claiming to be the production screen. Same discipline as
         applyCatVariant() and applyMerchVariant() on the other two Shop
         Add-ons screens, and as [data-section] on <html>.

         On #page-market a variant edits the screen that is already
         there; it must not append a unit to it. Q4 holds to that: its
         rails sit between two blocks that both stay. */
      target.dataset.idea = ideaValue;
      if (window.syncStatusBarTintNow) window.syncStatusBarTintNow();

      /* The filter button's availability is DERIVED from the attribute
         just written, not set alongside it: the sheet is Q4's and the
         baseline greys the button out. Called unconditionally and for
         every target, because it reads #page-market itself and no-ops
         when that is not the page being rendered — cheaper than making
         this function know which targets own a filter. */
      if (typeof syncMarketFilterButton === 'function') syncMarketFilterButton();

      /* Same contract, same reason, for the category row's tablist role:
         Q4 hides the chips in CSS, and the role has to follow them. Also
         derived from the attribute just written rather than passed in. */
      if (typeof syncMarketCategoryRow === 'function') syncMarketCategoryRow();

      /* No syncAllScrollers() here, unlike applyCatVariant() and
         applyMerchVariant(). That call exists to re-measure ARROW
         buttons against a rail that was display:none a frame ago, and
         .market-reorder-carousel has none: it is a bare overflow-x
         scroller, so there is nothing whose disabled state could go
         stale. syncAllScrollers() only visits .premium-section and
         [data-pdpc-nav]. Calling it would be a no-op dressed as a fix.

         NOTHING ELSE IS RENDERED HERE, on purpose. Q4's markup is static
         and CSS-gated, and no placeholder rows are left on any picker:
         the undefined ones were removed rather than left clickable. Do
         not invent banner copy, a discount mechanic, a bundle or a CTA
         for the post-selection position either — the slot that used to
         mark it is gone, which removes the prompt but not the rule: a
         guess shown in a review reads as a proposal. */
    }

function initIdeaPicker() {
      document.querySelectorAll('.idea-picker input[type="radio"]').forEach(function (input) {
        input.addEventListener('change', function () {
          if (!input.checked) return;
          var targetId = input.dataset.slot;
          renderIdeaIntoTarget(targetId, input.value);
          ProtoStorage.set('idea:' + targetId, input.value);
        });
      });

      /* Restore, per target, against a WHITELIST and a per-target
         default. ONE TARGET LEFT: Shop Add-ons, two rows, defaulting to
         the proposal. The map is kept as a map rather than flattened
         because the hook below is meant to take a second target back
         when a variant needs one.

         THE WHITELIST IS LOAD-BEARING, not defensive dressing. Three
         values that used to be selectable on Shop Add-ons — 'idea-1',
         'idea-2', 'idea-3' — are gone, and reviewers who clicked one
         still have it in storage. Restoring a dead value would write
         [data-idea="idea-2"], which no CSS rule matches, and leave the
         screen rendering the production layout while the radio showing
         as checked was Q4: a half-applied state, which is the exact
         failure the one-writer discipline exists to prevent. Same guard,
         and same reason, as MERCH_VARIANTS in initMerchVariantPicker().

         Note that old 'idea-1' now resolves to Q4 rather than to
         baseline. That is the same screen they last chose, since Q4 is
         the renamed variant 1, so the fallback happens to be exactly
         right here rather than merely safe.

         Keys are the target ids, so the stored value for Shop Add-ons
         moved from 'idea:upsellSlot' to 'idea:page-market'. A reviewer
         with the old key gets the target's default. 'idea:postMealSlot'
         is now orphaned the same way: its picker is gone, so the key is
         simply never read. It is not cleared on load, because a cleanup
         pass would be code running on every visit to delete something
         that costs nothing to leave.

         'page-addons-merch' is not in this list. That page's picker is
         now a variant switcher with its own key, 'addonsMerchVariant', so
         restoring 'idea:page-addons-merch' here would have written a
         data-idea attribute nothing reads and left a stale key with no
         consumer. */
      var IDEA_TARGETS = {
        'page-market':  { valid: ['baseline', 'q4'], fallback: 'q4' }
      };

      Object.keys(IDEA_TARGETS).forEach(function (targetId) {
        var conf = IDEA_TARGETS[targetId];
        // Always open on Q1, regardless of an earlier Baseline selection.
        // The internal q4 value is retained for the existing screen styles.
        var saved = conf.fallback;
        if (conf.valid.indexOf(saved) === -1) saved = conf.fallback;
        var input = document.querySelector('.idea-picker input[data-slot="' + targetId + '"][value="' + saved + '"]');
        if (input) input.checked = true;
        renderIdeaIntoTarget(targetId, saved);
      });
    }

var SECTIONS = { 'upsell-screen': { page: 'page-market' } };

var DEFAULT_SECTION = 'upsell-screen';

function showPage(id) {
      document.querySelectorAll('.page').forEach(function (p) {
        p.classList.toggle('active', p.id === id);
        // Reset scroll so each section opens at its own top rather than
        // inheriting the other's position.
        p.scrollTop = 0;
      });
    }

var RENAMED_SECTIONS = {};

function currentSection() {
      var h = (window.location.hash || '').replace('#', '');
      if (RENAMED_SECTIONS[h]) {
        h = RENAMED_SECTIONS[h];
        history.replaceState(null, '', '#' + h);
      }
      return SECTIONS[h] ? h : DEFAULT_SECTION;
    }
function fitShopAddons() {
  var stacked = window.innerWidth <= 680;
  var availableHeight = window.innerHeight - (stacked ? 150 : 8);
  var availableWidth = stacked ? window.innerWidth : window.innerWidth - 256;
  var scale = Math.max(0.2, Math.min(1, availableHeight / 880, availableWidth / 421));
  document.documentElement.style.setProperty('--device-scale', scale.toFixed(4));
}
window.addEventListener('resize', fitShopAddons);
document.addEventListener('DOMContentLoaded', function () {
  var screenFrame = document.getElementById('marketScreenFrame');
  var upsellScreen = document.getElementById('screen');
  document.querySelectorAll('input[name="screenPicker"]').forEach(function (input) {
    input.addEventListener('change', function () {
      if (!input.checked) return;
      var isMarket = input.value === 'market';
      if (isMarket && !screenFrame.getAttribute('src')) {
        screenFrame.src = '../index.html';
      }
      screenFrame.hidden = !isMarket;
      upsellScreen.hidden = isMarket;
    });
  });
  initStatusBarTint();
  if (document.documentElement.classList.contains('market-widgets-view')) {
    var categoryRow = document.querySelector('#page-market .market-category-row');
    categoryRow.querySelectorAll('.market-chip').forEach(function (chip) {
      chip.classList.remove('active');
      chip.setAttribute('aria-selected', 'false');
    });
    categoryRow.after(document.getElementById('premiumAddons'));
  }
  populateUpsellRails();
  if (document.documentElement.classList.contains('market-widgets-view')) addMarketProducts();
  initAddButtons();
  initFavCards();
  if (!document.documentElement.classList.contains('market-widgets-view')) initMarketChips();
  else initMarketProductFilters();
  initAddonSearch();
  // Q1 is the only version on this page. Do not restore an older Baseline choice.
  renderIdeaIntoTarget('page-market', document.documentElement.classList.contains('market-widgets-view') ? 'baseline' : 'q4');
  initMarketFilterSheet();
  showPage('page-market');
  syncCartBadge();
  if (window.syncStatusBarTintNow) window.syncStatusBarTintNow();
  fitShopAddons();
});
