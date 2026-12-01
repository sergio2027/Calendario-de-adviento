(() => {
  const STORAGE_OPENED = "adviento_opened_days_v1";
  const STORAGE_DONE = "adviento_done_days_v1";

  const gridEl = document.getElementById("calendar-grid");
  const progressTextEl = document.getElementById("progress-text");
  const progressFillEl = document.getElementById("progress-fill");
  const progressTrackEl = document.querySelector(".progress-track");
  const dateLabelEl = document.getElementById("current-date-label");
  const adminBadgeEl = document.getElementById("admin-badge");

  const modalBackdrop = document.getElementById("day-modal");
  const modalCard = document.getElementById("modal-card");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDayBadge = document.getElementById("modal-day-badge");
  const modalCategoryBadge = document.getElementById("modal-category-badge");
  const modalIcon = document.getElementById("modal-icon");
  const modalTitle = document.getElementById("modal-title");
  const modalVideoWrap = document.getElementById("modal-video-wrap");
  const modalVideo = document.getElementById("modal-video");
  const modalVideoCard = document.getElementById("modal-video-card");
  const modalVideoThumb = document.getElementById("modal-video-thumb");
  const modalVideoFallback = document.getElementById("modal-video-fallback");
  const modalCountdown = document.getElementById("modal-countdown");
  const countdownLabelEl = document.getElementById("countdown-label");
  const countdownGridEl = document.getElementById("countdown-grid");
  const cdDaysEl = document.getElementById("cd-days");
  const cdHoursEl = document.getElementById("cd-hours");
  const cdMinsEl = document.getElementById("cd-mins");
  const cdSecsEl = document.getElementById("cd-secs");
  const countdownExpiredEl = document.getElementById("countdown-expired");
  const modalMessage = document.getElementById("modal-message");
  const modalActivity = document.getElementById("modal-activity");
  const modalCompleteBtn = document.getElementById("modal-complete-btn");
  const sparkleBurstEl = document.getElementById("sparkle-burst");

  const urlParams = new URLSearchParams(window.location.search);
  const isAdminMode = urlParams.get("admin") === "sergio";
  const adminAllDays = isAdminMode && urlParams.get("all") === "1";

  let openedDays = loadSet(STORAGE_OPENED);
  let doneDays = loadSet(STORAGE_DONE);
  let activeDay = null;
  let countdownTimer = null;

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function getTodayInfo() {
    const now = new Date();
    const month = now.getMonth(); // 11 = diciembre
    const day = now.getDate();
    return { now, month, day };
  }

  function isDayUnlocked(item) {
    if (adminAllDays) return true;
    if (item.ready === false) return false;
    if (isAdminMode) return true;
    const { month, day } = getTodayInfo();
    if (month === 11) {
      return item.day <= day;
    }
    // Si aún no es diciembre (ej. noviembre), permanece bloqueado hasta el 1 de dic.
    return false;
  }

  function updateHeader() {
    const { now, month, day } = getTodayInfo();
    const monthsEs = [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];
    dateLabelEl.textContent = `${day} de ${monthsEs[month]} ${now.getFullYear()}`;

    const count = openedDays.size;
    progressTextEl.textContent = `${count} de ${ADVENT_DAYS.length} días abiertos`;
    const pct = Math.round((count / ADVENT_DAYS.length) * 100);
    progressFillEl.style.width = `${pct}%`;
    progressTrackEl.setAttribute("aria-valuenow", String(count));

    if (adminBadgeEl) {
      adminBadgeEl.hidden = !isAdminMode;
    }
  }

  function renderGrid() {
    gridEl.innerHTML = "";

    ADVENT_DAYS.forEach((item) => {
      const unlocked = isDayUnlocked(item);
      const isOpened = openedDays.has(item.day);
      const isDone = doneDays.has(item.day);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "day-card";

      // Estilos de puertita navideña alternados (hielo, lila, rojo festivo)
      if (!item.vibrant) {
        const doorStyles = ["door-ice", "door-lilac", "door-crimson"];
        card.classList.add(doorStyles[(item.day - 1) % doorStyles.length]);
      }

      if (item.vibrant) {
        card.classList.add("is-vibrant", `is-day-${item.day}`);
      }
      if (!unlocked) {
        card.classList.add("is-locked");
      } else if (isOpened) {
        card.classList.add("is-opened");
      }

      const statusEmoji = !unlocked ? "🔒" : isDone ? "💜" : isOpened ? "✨" : "🎁";
      const boxIcon = isOpened || item.showIconWhenLocked ? item.icon : "❄️";
      const ribbonHtml =
        item.vibrant && item.badge ? `<div class="day-tag">${item.badge}</div>` : "";

      card.innerHTML = `
        <div class="day-door-frame" aria-hidden="true"></div>
        <div class="day-top">
          <span class="day-number">${item.day}</span>
          <span class="day-status" aria-hidden="true">${statusEmoji}</span>
        </div>
        <div class="day-icon" aria-hidden="true">${boxIcon}</div>
        ${ribbonHtml}
      `;

      card.setAttribute(
        "aria-label",
        unlocked
          ? `Día ${item.day}: ${item.title}`
          : `Día ${item.day} bloqueado hasta el ${item.day} de diciembre`
      );

      card.addEventListener("click", () => {
        if (!unlocked) {
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          return;
        }
        openDayModal(item);
      });

      gridEl.appendChild(card);
    });
  }

  function openDayModal(item) {
    activeDay = item.day;
    openedDays.add(item.day);
    saveSet(STORAGE_OPENED, openedDays);

    modalDayBadge.textContent = `Día ${item.day}`;
    modalCategoryBadge.textContent = item.category;
    modalIcon.textContent = item.icon;
    modalTitle.textContent = item.title;
    if (item.videoUrl && modalVideoWrap && modalVideo) {
      const isLocalFile = window.location.protocol === "file:";
      const directLink = item.videoLink || item.videoUrl;
      if (modalVideoFallback) {
        modalVideoFallback.href = directLink;
      }

      if (isLocalFile && modalVideoCard && modalVideoThumb && item.videoThumb) {
        modalVideo.hidden = true;
        modalVideo.src = "";
        modalVideoThumb.src = item.videoThumb;
        modalVideoCard.href = directLink;
        modalVideoCard.hidden = false;
      } else {
        if (modalVideoCard) modalVideoCard.hidden = true;
        modalVideo.hidden = false;
        const sep = item.videoUrl.includes("?") ? "&" : "?";
        modalVideo.src = `${item.videoUrl}${sep}origin=${encodeURIComponent(window.location.origin)}`;
      }
      modalVideoWrap.hidden = false;
    } else if (modalVideoWrap && modalVideo) {
      modalVideo.src = "";
      modalVideo.hidden = false;
      if (modalVideoCard) modalVideoCard.hidden = true;
      modalVideoWrap.hidden = true;
    }

    modalMessage.textContent = item.message;

    stopCountdown();
    if (item.countdownTarget && modalCountdown) {
      startCountdown(item.countdownTarget, item.countdownLabel);
    } else if (modalCountdown) {
      modalCountdown.hidden = true;
    }

    modalActivity.textContent = item.activity;

    modalCard.classList.toggle("is-vibrant-modal", Boolean(item.vibrant));
    updateCompleteButton();

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";

    if (item.vibrant) {
      launchSparkles();
    }

    updateHeader();
    renderGrid();
  }

  function closeDayModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (modalVideo) {
      modalVideo.src = "";
    }
    stopCountdown();
    activeDay = null;
  }

  function stopCountdown() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  function startCountdown(targetIso, labelText) {
    if (!modalCountdown || !countdownGridEl || !countdownExpiredEl) return;
    modalCountdown.hidden = false;
    if (countdownLabelEl && labelText) {
      countdownLabelEl.textContent = labelText;
    }

    const targetTime = new Date(targetIso).getTime();

    const updateTick = () => {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        countdownGridEl.hidden = true;
        countdownExpiredEl.hidden = false;
        stopCountdown();
        return;
      }

      countdownGridEl.hidden = false;
      countdownExpiredEl.hidden = true;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      cdDaysEl.textContent = String(days).padStart(2, "0");
      cdHoursEl.textContent = String(hours).padStart(2, "0");
      cdMinsEl.textContent = String(mins).padStart(2, "0");
      cdSecsEl.textContent = String(secs).padStart(2, "0");
    };

    updateTick();
    countdownTimer = setInterval(updateTick, 1000);
  }

  function updateCompleteButton() {
    if (activeDay === null) return;
    const isDone = doneDays.has(activeDay);
    modalCompleteBtn.classList.toggle("is-done", isDone);
    modalCompleteBtn.textContent = isDone
      ? "¡Recuerdo vivido! ✓"
      : "Marcar como vivido 💜";
  }

  function launchSparkles() {
    sparkleBurstEl.innerHTML = "";
    const symbols = ["✨", "💜", "❄️", "🌟", "🎉", "🩵"];
    const total = 24;

    for (let i = 0; i < total; i++) {
      const span = document.createElement("span");
      span.className = "sparkle-particle";
      span.textContent = symbols[i % symbols.length];

      const startX = 20 + Math.random() * 60;
      const startY = 35 + Math.random() * 30;
      const dx = (Math.random() - 0.5) * 240;
      const dy = -90 - Math.random() * 190;

      span.style.left = `${startX}vw`;
      span.style.top = `${startY}vh`;
      span.style.setProperty("--dx", `${dx}px`);
      span.style.setProperty("--dy", `${dy}px`);
      span.style.animationDelay = `${Math.random() * 0.2}s`;

      sparkleBurstEl.appendChild(span);
    }

    setTimeout(() => {
      sparkleBurstEl.innerHTML = "";
    }, 1700);
  }

  // Event listeners
  modalCompleteBtn.addEventListener("click", () => {
    if (activeDay === null) return;
    if (doneDays.has(activeDay)) {
      doneDays.delete(activeDay);
    } else {
      doneDays.add(activeDay);
    }
    saveSet(STORAGE_DONE, doneDays);
    updateCompleteButton();
    renderGrid();
  });

  modalCloseBtn.addEventListener("click", closeDayModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeDayModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) closeDayModal();
  });

  // Nieve sutil en Canvas
  function initSnow() {
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = Math.min(48, Math.max(24, Math.floor(width / 18)));
    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.6,
      speedY: 0.4 + Math.random() * 0.9,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: 0.35 + Math.random() * 0.5
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speedY;
        f.x += f.speedX;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }

    tick();
  }

  function initBookCover() {
    const bookOverlay = document.getElementById("book-overlay");
    const bookCover = document.getElementById("book-cover");
    const openBookBtn = document.getElementById("open-book-btn");
    if (!bookOverlay || !bookCover || !openBookBtn) return;

    document.body.style.overflow = "hidden";

    const openBook = () => {
      if (bookOverlay.classList.contains("is-opening")) return;
      bookOverlay.classList.add("is-opening");
      launchSparkles();
      setTimeout(() => {
        bookOverlay.hidden = true;
        document.body.style.overflow = "";
      }, 900);
    };

    openBookBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBook();
    });
    bookCover.addEventListener("click", openBook);
  }

  function initSecurityAlert() {
    const alertBackdrop = document.getElementById("security-alert");
    const acceptBtn = document.getElementById("security-accept-btn");
    if (!alertBackdrop || !acceptBtn) return;

    const closeAlert = () => {
      alertBackdrop.classList.add("is-closing");
      setTimeout(() => {
        alertBackdrop.hidden = true;
      }, 280);
    };

    acceptBtn.addEventListener("click", closeAlert);
  }

  // Inicializar
  updateHeader();
  renderGrid();
  initSnow();
  initBookCover();
  initSecurityAlert();
})();
