/**
 * Calendario de Adviento (Cuatro regalos)
 * - Soporta modo 'daily' (uno por día desde startDate) o 'all' (todos abiertos).
 * - Guarda progreso y estado del vale en LocalStorage.
 * - Desbloquea la pantalla final cuando los 4 regalos han sido abiertos.
 */
(function () {
  const STORAGE_OPENED_KEY = 'nuestro_diciembre_opened_v2';
  const STORAGE_VOUCHER_KEY = 'nuestro_diciembre_voucher_v2';
  const STORAGE_RIDDLE_KEY = 'nuestro_diciembre_riddle_v1';

  const BOX_PALETTES = {
    pink: { box: '#F5DDE4', lid: '#EBC2CE', ribbon: '#702B3D' },
    wine: { box: '#E9C5CE', lid: '#D89AA9', ribbon: '#526B52' },
    pine: { box: '#DCE5DC', lid: '#C2D2C2', ribbon: '#702B3D' }
  };

  function getOpenedGifts() {
    try {
      const raw = localStorage.getItem(STORAGE_OPENED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveOpenedGift(giftId) {
    const current = getOpenedGifts();
    if (!current.includes(giftId)) {
      current.push(giftId);
      try {
        localStorage.setItem(STORAGE_OPENED_KEY, JSON.stringify(current));
      } catch {
        // Ignorar si LocalStorage no está disponible
      }
    }
    return current;
  }

  function isVoucherRedeemed(giftId) {
    try {
      return localStorage.getItem(`${STORAGE_VOUCHER_KEY}_${giftId}`) === 'true';
    } catch {
      return false;
    }
  }

  function setVoucherRedeemed(giftId) {
    try {
      localStorage.setItem(`${STORAGE_VOUCHER_KEY}_${giftId}`, 'true');
    } catch {
      // Ignorar si LocalStorage no está disponible
    }
  }

  function parseLocalDateTime(isoLocal) {
    const [datePart, timePart = '00:00:00'] = isoLocal.split('T');
    const [y, m, d] = datePart.split('-').map(Number);
    const [hh = 0, mm = 0, ss = 0] = timePart.split(':').map(Number);
    return new Date(y, m - 1, d, hh, mm, ss);
  }

  function getUnlockInfo(gift, giftIndex, adventConfig) {
    if (!adventConfig || adventConfig.unlockMode === 'all') {
      return { unlocked: true, label: '' };
    }

    let unlockDate;
    let hasCustomTime = false;

    if (gift.unlockAt) {
      unlockDate = parseLocalDateTime(gift.unlockAt);
      hasCustomTime = unlockDate.getHours() !== 0 || unlockDate.getMinutes() !== 0;
    } else {
      const start = parseLocalDateTime(adventConfig.startDate || '2026-12-18');
      unlockDate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + giftIndex);
    }

    if (new Date() >= unlockDate) {
      return { unlocked: true, label: '' };
    }

    const formattedDate = unlockDate.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short'
    });

    if (hasCustomTime) {
      const hh = String(unlockDate.getHours()).padStart(2, '0');
      const mm = String(unlockDate.getMinutes()).padStart(2, '0');
      return { unlocked: false, label: `Se abre el ${formattedDate} · ${hh}:${mm}` };
    }

    return { unlocked: false, label: `Se abre el ${formattedDate}` };
  }

  function createGiftBoxSVG(colorKey, isOpened) {
    const palette = BOX_PALETTES[colorKey] || BOX_PALETTES.pink;
    const lidTransform = isOpened ? 'translate(0, -6) rotate(-6 40 28)' : '';

    return `
      <svg viewBox="0 0 80 80" width="76" height="76" fill="none" aria-hidden="true">
        <rect x="14" y="32" width="52" height="38" rx="6" fill="${palette.box}" stroke="#702B3D" stroke-width="1.6"/>
        <rect x="36" y="32" width="8" height="38" fill="${palette.ribbon}" opacity="0.9"/>
        <g transform="${lidTransform}">
          <rect x="10" y="22" width="60" height="12" rx="4" fill="${palette.lid}" stroke="#702B3D" stroke-width="1.6"/>
          <rect x="36" y="22" width="8" height="12" fill="${palette.ribbon}"/>
          <path d="M40 22 C31 12, 22 14, 24 21 C26 24, 34 23, 40 22 Z" fill="${palette.ribbon}"/>
          <path d="M40 22 C49 12, 58 14, 56 21 C54 24, 46 23, 40 22 Z" fill="${palette.ribbon}"/>
        </g>
      </svg>
    `;
  }

  function buildGiftModalContent(gift) {
    const wrapper = document.createElement('div');

    const tag = document.createElement('span');
    tag.className = 'modal__tag';
    tag.textContent = gift.modalTag;

    const title = document.createElement('h3');
    title.id = 'modal-title';
    title.className = 'modal__title';
    title.textContent = gift.modalTitle;

    wrapper.appendChild(tag);
    wrapper.appendChild(title);

    if (gift.type === 'letter') {
      const stage = document.createElement('div');
      stage.className = 'envelope-stage';

      const envelope = document.createElement('div');
      envelope.className = 'envelope';
      envelope.setAttribute('role', 'button');
      envelope.setAttribute('tabindex', '0');
      envelope.setAttribute('aria-label', 'Abrir sobre de la carta');

      envelope.innerHTML = `
        <div class="envelope__flap"></div>
        <div class="envelope__seal" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </div>
      `;

      const hint = document.createElement('p');
      hint.className = 'envelope__hint';
      hint.textContent = 'Toca el sobre para abrir tu carta';

      const paper = document.createElement('div');
      paper.className = 'letter-paper';

      (gift.letterParagraphs || []).forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        paper.appendChild(p);
      });

      const sign = document.createElement('p');
      sign.className = 'letter-paper__sign handwritten';
      sign.textContent = gift.letterSignature || '';
      paper.appendChild(sign);

      const openEnvelope = () => {
        if (envelope.classList.contains('is-open')) return;
        envelope.classList.add('is-open');
        hint.textContent = 'Con todo mi cariño:';
        setTimeout(() => {
          paper.classList.add('is-visible');
        }, 320);
      };

      envelope.addEventListener('click', openEnvelope);
      envelope.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEnvelope();
        }
      });

      stage.appendChild(envelope);
      stage.appendChild(hint);
      stage.appendChild(paper);
      wrapper.appendChild(stage);
    } else if (gift.type === 'gallery') {
      const gallery = document.createElement('div');
      gallery.className = 'gift-gallery';

      (gift.gallery || []).forEach((item) => {
        const card = document.createElement('div');

        const fig = document.createElement('figure');
        fig.className = 'polaroid';
        const media = document.createElement('div');
        media.className = 'polaroid__media film-effect';
        const img = document.createElement('img');
        img.src = item.photo;
        img.alt = item.caption;
        media.appendChild(img);

        const cap = document.createElement('figcaption');
        cap.className = 'polaroid__caption handwritten';
        cap.textContent = item.caption;

        fig.appendChild(media);
        fig.appendChild(cap);

        const note = document.createElement('p');
        note.className = 'gift-gallery__note';
        note.textContent = item.note;

        card.appendChild(fig);
        card.appendChild(note);
        gallery.appendChild(card);
      });

      wrapper.appendChild(gallery);
    } else if (gift.type === 'voucher') {
      const voucher = document.createElement('div');
      voucher.className = 'voucher';

      const badge = document.createElement('span');
      badge.className = 'voucher__badge';
      badge.textContent = gift.voucherBadge;

      const vTitle = document.createElement('h4');
      vTitle.className = 'voucher__title';
      vTitle.textContent = gift.voucherTitle;

      const vDesc = document.createElement('p');
      vDesc.className = 'voucher__desc';
      vDesc.textContent = gift.voucherDescription;

      const vMeta = document.createElement('p');
      vMeta.className = 'voucher__meta';
      vMeta.textContent = gift.voucherMeta;

      voucher.appendChild(badge);
      voucher.appendChild(vTitle);
      voucher.appendChild(vDesc);
      voucher.appendChild(vMeta);

      if (isVoucherRedeemed(gift.id)) {
        const stamp = document.createElement('span');
        stamp.className = 'voucher__redeemed';
        stamp.textContent = '✓ Vale canjeado con amor';
        voucher.appendChild(stamp);
      } else {
        const redeemBtn = document.createElement('button');
        redeemBtn.type = 'button';
        redeemBtn.className = 'btn btn--wine';
        redeemBtn.textContent = 'Canjear vale';
        redeemBtn.addEventListener('click', () => {
          setVoucherRedeemed(gift.id);
          redeemBtn.replaceWith(
            Object.assign(document.createElement('span'), {
              className: 'voucher__redeemed',
              textContent: '✓ Vale canjeado con amor'
            })
          );
          if (typeof window.showToast === 'function') {
            window.showToast('¡Vale guardado! Solo muéstrame esta pantalla');
          }
        });
        voucher.appendChild(redeemBtn);
      }

      wrapper.appendChild(voucher);
    } else if (gift.type === 'physical') {
      const card = document.createElement('div');
      card.className = 'physical-gift';

      const icon = document.createElement('div');
      icon.className = 'physical-gift__icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = `
        <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
          <circle cx="32" cy="32" r="28" fill="#F5DDE4" stroke="#B96F83" stroke-width="1.5"/>
          <path d="M22 42 L40 24 L44 28 L26 46 L20 48 Z" fill="#FFFDF9" stroke="#702B3D" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M36 28 L40 32" stroke="#702B3D" stroke-width="1.6"/>
          <path d="M18 22 C20 18, 25 18, 27 22 C29 18, 34 18, 36 22" stroke="#526B52" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="44" cy="44" r="3" fill="#702B3D" opacity="0.7"/>
        </svg>
      `;

      const heading = document.createElement('h4');
      heading.className = 'physical-gift__title';
      heading.textContent = gift.physicalTitle || '¡Ve por tu regalo!';

      const desc = document.createElement('p');
      desc.className = 'physical-gift__desc';
      desc.textContent = gift.physicalDescription || '';

      const clue = document.createElement('p');
      clue.className = 'physical-gift__clue handwritten';
      clue.textContent = gift.physicalClue || '';

      card.appendChild(icon);
      card.appendChild(heading);
      card.appendChild(desc);
      if (gift.physicalClue) card.appendChild(clue);

      wrapper.appendChild(card);
    } else {
      const box = document.createElement('div');
      box.className = 'surprise-box';

      const text = document.createElement('p');
      text.className = 'surprise-box__text';
      text.textContent = gift.surpriseText;
      box.appendChild(text);

      if (gift.videoSrc) {
        const video = document.createElement('video');
        video.className = 'surprise-box__video';
        video.src = gift.videoSrc;
        video.controls = true;
        video.playsInline = true;
        box.appendChild(video);
      } else {
        const note = document.createElement('div');
        note.className = 'surprise-box__placeholder';
        note.textContent = 'Puedes agregar un video personalizado en js/config.js (campo videoSrc del Regalo 4) o dejar este mensaje especial.';
        box.appendChild(note);
      }

      wrapper.appendChild(box);
    }

    return wrapper;
  }

  window.initAdventCalendar = function initAdventCalendar(config, onAllOpened) {
    const grid = document.getElementById('advent-grid');
    const progressEl = document.getElementById('advent-progress');
    const subtitleEl = document.getElementById('advent-subtitle');
    const modal = document.getElementById('gift-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.getElementById('modal-close');

    if (!grid || !config || !Array.isArray(config.gifts)) return;

    if (subtitleEl && config.advent) {
      subtitleEl.textContent = config.advent.unlockMode === 'daily'
        ? config.advent.subtitleDaily
        : config.advent.subtitleAll;
    }

    let lastTriggerEl = null;
    let lockedTapCount = 0;

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    function openCuriosityModal(triggerEl) {
      if (!modal || !modalBody) return;
      lastTriggerEl = triggerEl;
      modalBody.innerHTML = '';

      const box = document.createElement('div');
      box.className = 'curiosity-modal';

      const tag = document.createElement('span');
      tag.className = 'modal__tag';
      tag.textContent = 'Alerta navideña, wiu wiu wiu';

      const title = document.createElement('h3');
      title.id = 'modal-title';
      title.className = 'modal__title';
      title.textContent = '¿Acaso no puedes esperar mi niñetaaaa?';

      const p1 = document.createElement('p');
      p1.className = 'curiosity-modal__text';
      p1.textContent = 'Mmm... veo que la curiosidad está pudiendo contigo. ¿No sabes que las mejores sorpresas necesitan su tiempo? Santa está vigilando y yo también. JAJAJA.';

      const p2 = document.createElement('p');
      p2.className = 'curiosity-modal__question';
      p2.textContent = '¿De verdad quieres arriesgarte a romper la magia?';

      const okBtn = document.createElement('button');
      okBtn.type = 'button';
      okBtn.className = 'btn btn--wine';
      okBtn.textContent = 'Prometo esperar';
      okBtn.addEventListener('click', closeModal);

      box.appendChild(tag);
      box.appendChild(title);
      box.appendChild(p1);
      box.appendChild(p2);
      box.appendChild(okBtn);
      modalBody.appendChild(box);

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    function openGiftModal(gift, triggerEl) {
      if (!modal || !modalBody) return;
      lastTriggerEl = triggerEl;
      modalBody.innerHTML = '';
      modalBody.appendChild(buildGiftModalContent(gift));
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    modal?.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close-modal')) {
        closeModal();
      }
    });
    closeBtn?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeModal();
      }
    });

    function renderGrid(isRerender = false) {
      const openedIds = getOpenedGifts();
      grid.innerHTML = '';

      config.gifts.forEach((gift, index) => {
        const unlockInfo = getUnlockInfo(gift, index, config.advent);
        const isOpened = unlockInfo.unlocked && openedIds.includes(gift.id);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isRerender ? 'gift-card' : 'gift-card reveal';
        if (!isRerender) {
          btn.style.transitionDelay = `${index * 90}ms`;
        }
        if (isOpened) {
          btn.classList.add('gift-card--opened', 'gift-card--unlocked');
        } else if (unlockInfo.unlocked) {
          btn.classList.add('gift-card--unlocked');
        } else {
          btn.classList.add('gift-card--locked');
        }

        const num = document.createElement('span');
        num.className = 'gift-card__number';
        num.textContent = `0${gift.id}`;
        btn.appendChild(num);

        if (isOpened) {
          const status = document.createElement('span');
          status.className = 'gift-card__status gift-card__status--opened';
          status.textContent = 'Abierto ✓';
          btn.appendChild(status);
        } else if (!unlockInfo.unlocked) {
          const status = document.createElement('span');
          status.className = 'gift-card__status gift-card__status--locked';
          status.textContent = 'Cerrado';
          btn.appendChild(status);
        }

        const iconWrap = document.createElement('div');
        iconWrap.className = 'gift-card__icon';
        iconWrap.innerHTML = createGiftBoxSVG(gift.color, isOpened);
        btn.appendChild(iconWrap);

        const title = document.createElement('h3');
        title.className = 'gift-card__title';
        title.textContent = gift.boxTitle;
        btn.appendChild(title);

        const hint = document.createElement('p');
        hint.className = 'gift-card__hint';
        hint.textContent = unlockInfo.unlocked ? gift.boxHint : unlockInfo.label;
        btn.appendChild(hint);

        btn.addEventListener('click', () => {
          if (!unlockInfo.unlocked) {
            lockedTapCount += 1;
            if (lockedTapCount >= 5) {
              lockedTapCount = 0;
              openCuriosityModal(btn);
              return;
            }
            if (typeof window.showToast === 'function') {
              window.showToast('Con que queriendo abrir el regalo antes de tiempo, mmmmm.');
            }
            return;
          }

          const updated = saveOpenedGift(gift.id);
          renderGrid(true);
          openGiftModal(gift, btn);

          if (updated.length >= config.gifts.length && typeof onAllOpened === 'function') {
            onAllOpened(false);
          }
        });

        grid.appendChild(btn);
      });

      if (progressEl) {
        progressEl.textContent = `${openedIds.length} de ${config.gifts.length} regalos abiertos`;
      }

      if (openedIds.length >= config.gifts.length && typeof onAllOpened === 'function') {
        onAllOpened(true);
      }
    }

    renderGrid();


    // Acertijo navideño (botón debajo del regalo 5)
    const riddleBtn = document.getElementById('riddle-btn');
    const riddleCfg = config.riddle;

    if (riddleBtn && riddleCfg) {
      const btnSpan = riddleBtn.querySelector('span');

      if (btnSpan && riddleCfg.buttonText) {
        btnSpan.textContent = riddleCfg.buttonText;
      }

      const buildRiddleLetter = () => {
        const box = document.createElement('div');

        const tag = document.createElement('span');
        tag.className = 'modal__tag';
        tag.textContent = riddleCfg.letterTag || 'Acertijo navideño';

        const title = document.createElement('h3');
        title.id = 'modal-title';
        title.className = 'modal__title';
        title.textContent = riddleCfg.letterTitle || '¡Lo lograste!';

        const paper = document.createElement('div');
        paper.className = 'letter-paper is-visible';

        (riddleCfg.letterParagraphs || []).forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          paper.appendChild(p);
        });

        const sign = document.createElement('p');
        sign.className = 'letter-paper__sign handwritten';
        sign.textContent = riddleCfg.letterSignature || '';
        paper.appendChild(sign);

        box.appendChild(tag);
        box.appendChild(title);
        box.appendChild(paper);

        return box;
      };

      const openRiddleModal = (triggerEl) => {
        if (!modal || !modalBody) return;

        lastTriggerEl = triggerEl;
        modalBody.innerHTML = '';

        // PIN: no se guarda el progreso.
        // Siempre deberá introducirlo nuevamente.
        const expectedPin = String(riddleCfg.pin || '23073015');
        let entered = '';

        const wrap = document.createElement('div');
        wrap.className = 'pin-modal';

        const tag = document.createElement('span');
        tag.className = 'modal__tag';
        tag.textContent = 'Acertijo navideño';

        const title = document.createElement('h3');
        title.id = 'modal-title';
        title.className = 'modal__title';
        title.textContent = 'Ingresa el código secreto';

        const subtitle = document.createElement('p');
        subtitle.className = 'pin-modal__subtitle';
        subtitle.textContent = `Toca los números para completar el PIN de ${expectedPin.length} dígitos.`;

        // Indicadores del PIN
        const dotsWrap = document.createElement('div');
        dotsWrap.className = 'pin-dots';

        const dotEls = [];

        for (let i = 0; i < expectedPin.length; i++) {
          const dot = document.createElement('span');
          dot.className = 'pin-dot';
          dotsWrap.appendChild(dot);
          dotEls.push(dot);
        }

        const feedback = document.createElement('p');
        feedback.className = 'pin-feedback';

        const pad = document.createElement('div');
        pad.className = 'pin-pad';

        const updateDots = () => {
          dotEls.forEach((dot, idx) => {
            if (idx < entered.length) {
              dot.textContent = entered[idx];
              dot.classList.add('is-filled');
            } else {
              dot.textContent = '';
              dot.classList.remove('is-filled');
            }
          });
        };

        // Comprobar PIN
        const checkPin = () => {
          if (entered.length < expectedPin.length) return;

          if (entered === expectedPin) {
            // PIN correcto: mostrar carta
            // No se guarda ningún dato.
            modalBody.innerHTML = '';
            modalBody.appendChild(buildRiddleLetter());

            closeBtn?.focus();

          } else {
            feedback.textContent =
              'Mmm... ese no es el código todavía. ¡Revisa las pistas!';

            dotsWrap.classList.remove('is-shaking');
            void dotsWrap.offsetWidth;
            dotsWrap.classList.add('is-shaking');

            setTimeout(() => {
              entered = '';
              updateDots();
            }, 450);
          }
        };

        // Teclado táctil
        const keys = [
          '1', '2', '3',
          '4', '5', '6',
          '7', '8', '9',
          'Limpiar', '0', '⌫'
        ];

        keys.forEach((key) => {
          const kBtn = document.createElement('button');
          kBtn.type = 'button';
          kBtn.className = 'pin-key';
          kBtn.textContent = key;

          if (key === 'Limpiar' || key === '⌫') {
            kBtn.classList.add('pin-key--action');
          }

          kBtn.addEventListener('click', () => {
            feedback.textContent = '';

            if (key === 'Limpiar') {
              entered = '';
              updateDots();

            } else if (key === '⌫') {
              entered = entered.slice(0, -1);
              updateDots();

            } else if (entered.length < expectedPin.length) {
              entered += key;
              updateDots();
              checkPin();
            }
          });

          pad.appendChild(kBtn);
        });

        // Pistas
        const hintsBox = document.createElement('div');
        hintsBox.className = 'pin-hints';

        const hintsTitle = document.createElement('p');
        hintsTitle.className = 'pin-hints__title';
        hintsTitle.textContent = 'Pistas';

        const hintsList = document.createElement('ol');
        hintsList.className = 'pin-hints__list';

        (riddleCfg.hints || []).forEach((h) => {
          const li = document.createElement('li');
          li.textContent = h;
          hintsList.appendChild(li);
        });

        hintsBox.appendChild(hintsTitle);
        hintsBox.appendChild(hintsList);

        // Construir modal
        wrap.appendChild(tag);
        wrap.appendChild(title);
        wrap.appendChild(subtitle);
        wrap.appendChild(dotsWrap);
        wrap.appendChild(feedback);
        wrap.appendChild(pad);
        wrap.appendChild(hintsBox);

        modalBody.appendChild(wrap);

        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        closeBtn?.focus();
      };

      riddleBtn.addEventListener('click', () => {
        openRiddleModal(riddleBtn);
      });
    }
  };
})();
