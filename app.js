(() => {
  const WHATSAPP_NUMBER = "5563999432564";
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const INTENTS = {
    divulgar: {
      note: "Avaliação prática da presença da sua empresa no Google, Instagram e anúncios locais.",
      cta: "Falar sobre minha empresa no WhatsApp",
      message:
        "Olá Duilio, vim pelo contato.dluz.com.br e quero divulgar minha empresa com a DLuz Digital."
    },
    video: {
      note: "Produção de vídeos comerciais, Reels e anúncios pensados para prender atenção e vender.",
      cta: "Solicitar produção de vídeo no WhatsApp",
      message:
        "Olá Duilio, vim pelo contato.dluz.com.br e quero conversar sobre produção de vídeo com a DLuz Digital."
    },
    trafego: {
      note: "Site rápido em domínio próprio e campanhas no Meta Ads e Google Ads levando direto para o WhatsApp.",
      cta: "Falar sobre site e anúncios no WhatsApp",
      message:
        "Olá Duilio, vim pelo contato.dluz.com.br e quero orçamento de site e tráfego pago com a DLuz Digital."
    },
    publi: {
      note: "Inserções, patrocínios e divulgação da sua marca nos canais DLuz GG, DLuz Games e rede DLuz.",
      cta: "Propor parceria nos canais pelo WhatsApp",
      message:
        "Olá Duilio, vim pelo contato.dluz.com.br e quero saber sobre publicidade e parceria nos seus canais."
    }
  };

  const ICONS = {
    instagram:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.9"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    youtube:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" stroke="currentColor" stroke-width="1.9"/><path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor"/></svg>',
    tiktok:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M14 4v10.5a3.5 3.5 0 1 1-2.5-3.35V8.5a6 6 0 1 0 5 5.92V9.2a7 7 0 0 0 3.5 1V7.6a4.5 4.5 0 0 1-3.5-3.6H14Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    facebook:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M14.5 8H17V4.5h-2.8C11.3 4.5 10 6.1 10 8.8V11H7.5v3.5H10V20h3.6v-5.5h2.9l.5-3.5h-3.4V9.1c0-.7.3-1.1.9-1.1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    globe:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" stroke="currentColor" stroke-width="1.7"/></svg>',
    shop:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 8h12l-1 12H7L6 8ZM9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const ARROW_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const TAB_ORDER = ["principais", "dluzgg", "dluzgames", "ecossistema"];

  const CHANNELS = {
    principais: [
      {
        title: "DLuz GG no Instagram",
        meta: "@dluz.gg · Futebol, cortes, humor e react",
        url: "https://www.instagram.com/dluz.gg/",
        icon: "instagram"
      },
      {
        title: "DLuz Games no YouTube",
        meta: "@dluzgames · Games, emuladores e tecnologia",
        url: "https://www.youtube.com/@dluzgames",
        icon: "youtube"
      },
      {
        title: "DLuz Games no Instagram",
        meta: "@dluzgames · Novidades gamer e bastidores",
        url: "https://www.instagram.com/dluzgames/",
        icon: "instagram"
      },
      {
        title: "DLuz FC no YouTube",
        meta: "@dluzfc · Opinião esportiva, futebol e highlights",
        url: "https://www.youtube.com/@dluzfc",
        icon: "youtube"
      },
      {
        title: "DLuz Digital no Instagram",
        meta: "@dluz.digital · Marketing digital, sites e inteligência artificial",
        url: "https://www.instagram.com/dluz.digital/",
        icon: "instagram"
      },
      {
        title: "Loja Oficial DLuz",
        meta: "loja.dluz.com.br · Softwares e produtos oficiais DLuz Games",
        url: "https://loja.dluz.com.br/",
        icon: "shop"
      }
    ],
    dluzgg: [
      {
        title: "DLuz GG no Instagram",
        meta: "@dluz.gg · Reels diários de futebol, humor e react",
        url: "https://www.instagram.com/dluz.gg/",
        icon: "instagram"
      },
      {
        title: "DLuz GG no TikTok",
        meta: "@dluzgg · Cortes rápidos e opinião esportiva",
        url: "https://www.tiktok.com/@dluzgg",
        icon: "tiktok"
      },
      {
        title: "DLuz FC no YouTube",
        meta: "@dluzfc · Vídeos longos, análises e highlights",
        url: "https://www.youtube.com/@dluzfc",
        icon: "youtube"
      },
      {
        title: "DLuz Cortes no YouTube",
        meta: "@dluzcortes · Cortes e Shorts virais",
        url: "https://www.youtube.com/@dluzcortes",
        icon: "youtube"
      },
      {
        title: "Dluz FC no Facebook",
        meta: "facebook.com/dluzfc · Página oficial de futebol e cortes",
        url: "https://www.facebook.com/dluzfc",
        icon: "facebook"
      }
    ],
    dluzgames: [
      {
        title: "DLuz Games no YouTube",
        meta: "@dluzgames · Canal principal de jogos, PC e mobile",
        url: "https://www.youtube.com/@dluzgames",
        icon: "youtube"
      },
      {
        title: "DLuz Games no Instagram",
        meta: "@dluzgames · Lançamentos, dicas e comunidade",
        url: "https://www.instagram.com/dluzgames/",
        icon: "instagram"
      },
      {
        title: "DLuz Games no TikTok",
        meta: "@dluzgames · Vídeos curtos de games e otimizações",
        url: "https://www.tiktok.com/@dluzgames",
        icon: "tiktok"
      },
      {
        title: "DLuz Games no Facebook",
        meta: "facebook.com/dluzgames · Página oficial de games",
        url: "https://www.facebook.com/dluzgames",
        icon: "facebook"
      },
      {
        title: "Portal DLuz Games",
        meta: "dluzgames.com.br · Artigos, guias e reviews",
        url: "https://dluzgames.com.br/",
        icon: "globe"
      },
      {
        title: "Loja Oficial DLuz",
        meta: "loja.dluz.com.br · DLuzMobiladorPlus e softwares oficiais",
        url: "https://loja.dluz.com.br/",
        icon: "shop"
      }
    ],
    ecossistema: [
      {
        title: "DLuz Digital no YouTube",
        meta: "@dluzdigitalpso · Marketing digital, IA e negócios",
        url: "https://www.youtube.com/@dluzdigitalpso",
        icon: "youtube"
      },
      {
        title: "Play DLuz no YouTube",
        meta: "@dluzblox · Gameplays, desafios e entretenimento",
        url: "https://www.youtube.com/@dluzblox",
        icon: "youtube"
      },
      {
        title: "Joga DLuz no YouTube",
        meta: "@jogadluz · Vídeos e gameplays extras",
        url: "https://www.youtube.com/@jogadluz",
        icon: "youtube"
      },
      {
        title: "PSO TV no Instagram",
        meta: "@pso.tv · Conteúdo e novidades de Paraíso do Tocantins",
        url: "https://www.instagram.com/pso.tv/",
        icon: "instagram"
      },
      {
        title: "Portal DLuz News",
        meta: "dluz.com.br · Notícias de tecnologia, games e cultura",
        url: "https://dluz.com.br/",
        icon: "globe"
      },
      {
        title: "Duilio Luz no Instagram",
        meta: "@duilioluz · Perfil pessoal e bastidores",
        url: "https://www.instagram.com/duilioluz/",
        icon: "instagram"
      }
    ]
  };

  /* 1. Sticky Topbar Scroll Edge Effect */
  const topbar = document.getElementById("topbar");
  function syncScrollState() {
    if (!topbar) return;
    topbar.dataset.scrolled = window.scrollY > 8 ? "true" : "false";
  }
  syncScrollState();
  window.addEventListener("scroll", syncScrollState, { passive: true });

  /* 2. Sliding Thumb Helper (interruptible GPU transform) */
  function positionThumb(container, thumb, activeEl, instant = false) {
    if (!container || !thumb || !activeEl) return;
    const x = activeEl.offsetLeft;
    const y = activeEl.offsetTop;
    const w = activeEl.offsetWidth;
    const h = activeEl.offsetHeight;

    if (instant) {
      thumb.style.transition = "none";
    }
    thumb.style.width = `${w}px`;
    thumb.style.height = `${h}px`;
    thumb.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    thumb.dataset.ready = "true";
    container.dataset.thumbReady = "true";

    if (instant) {
      thumb.getBoundingClientRect();
      thumb.style.transition = "";
    }
  }

  /* 3. DLuz Digital Intent Segmented Control + Blur Crossfade */
  const intentControl = document.getElementById("intent-control");
  const intentThumb = document.getElementById("intent-thumb");
  const intentButtons = Array.from(document.querySelectorAll("[data-intent]"));
  const intentNote = document.getElementById("intent-note");
  const ctaLink = document.getElementById("agency-whatsapp-cta");
  const ctaText = document.getElementById("agency-cta-text");

  let activeIntent = "divulgar";
  let intentSwapTimer = null;

  function setIntent(key, { animate = true } = {}) {
    const data = INTENTS[key];
    if (!data || (key === activeIntent && animate)) return;
    activeIntent = key;

    let activeBtn = null;
    intentButtons.forEach((btn) => {
      const isSelected = btn.dataset.intent === key;
      btn.setAttribute("aria-checked", String(isSelected));
      if (isSelected) activeBtn = btn;
    });

    positionThumb(intentControl, intentThumb, activeBtn, !animate || prefersReducedMotion());

    if (ctaLink) {
      ctaLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.message)}`;
    }

    if (intentSwapTimer) {
      window.clearTimeout(intentSwapTimer);
      intentSwapTimer = null;
    }

    if (!animate || prefersReducedMotion()) {
      if (intentNote) intentNote.textContent = data.note;
      if (ctaText) ctaText.textContent = data.cta;
      return;
    }

    intentNote?.classList.add("is-swapping");
    ctaText?.classList.add("is-swapping");

    intentSwapTimer = window.setTimeout(() => {
      if (intentNote) intentNote.textContent = data.note;
      if (ctaText) ctaText.textContent = data.cta;
      requestAnimationFrame(() => {
        intentNote?.classList.remove("is-swapping");
        ctaText?.classList.remove("is-swapping");
      });
    }, 95);
  }

  intentButtons.forEach((btn) => {
    btn.addEventListener("click", () => setIntent(btn.dataset.intent, { animate: true }));
  });

  /* 4. Official Channels Tabs with Spatial Direction via WAAPI */
  const channelTabs = document.getElementById("channel-tabs");
  const tabThumb = document.getElementById("tab-thumb");
  const tabButtons = Array.from(document.querySelectorAll("[data-tab]"));
  const channelList = document.getElementById("channel-list");

  let activeTab = "principais";
  let listAnim = null;

  function renderChannels(tabKey, { animate = true } = {}) {
    const items = CHANNELS[tabKey];
    if (!items || !channelList || (tabKey === activeTab && animate)) return;

    const prevIndex = TAB_ORDER.indexOf(activeTab);
    const nextIndex = TAB_ORDER.indexOf(tabKey);
    const direction = nextIndex >= prevIndex ? 1 : -1;
    activeTab = tabKey;

    let activeBtn = null;
    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === tabKey;
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) activeBtn = btn;
    });

    positionThumb(channelTabs, tabThumb, activeBtn, !animate || prefersReducedMotion());

    channelList.innerHTML = items
      .map(
        (item) => `
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="channel-row">
            <span class="channel-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.globe}</span>
            <span class="channel-body">
              <span class="channel-title">${item.title}</span>
              <span class="channel-meta">${item.meta}</span>
            </span>
            <span class="channel-arrow" aria-hidden="true">${ARROW_SVG}</span>
          </a>
        `
      )
      .join("");

    if (!animate || !channelList.animate) return;
    if (listAnim) listAnim.cancel();

    const offsetX = prefersReducedMotion() ? 0 : direction * 10;
    listAnim = channelList.animate(
      [
        { opacity: 0.2, transform: `translate3d(${offsetX}px, 0, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" }
      ],
      {
        duration: prefersReducedMotion() ? 140 : 210,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "both"
      }
    );
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => renderChannels(btn.dataset.tab, { animate: true }));
  });

  /* Position sliding thumbs after fonts & on resize */
  function syncAllThumbs() {
    const activeIntentBtn = intentControl?.querySelector('[aria-checked="true"]');
    const activeTabBtn = channelTabs?.querySelector('[aria-selected="true"]');
    positionThumb(intentControl, intentThumb, activeIntentBtn, true);
    positionThumb(channelTabs, tabThumb, activeTabBtn, true);
  }

  syncAllThumbs();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllThumbs);
  }
  window.addEventListener("resize", syncAllThumbs, { passive: true });

  /* 5. Share Button + Sonner-style Interruptible Toast */
  const shareBtn = document.getElementById("share-btn");
  const shareLabel = document.getElementById("share-label");
  const copyToast = document.getElementById("copy-toast");
  const copyToastText = document.getElementById("copy-toast-text");
  let toastTimer = null;
  let copiedResetTimer = null;

  function showToast(text) {
    if (!copyToast || !copyToastText) return;
    copyToastText.textContent = text;
    copyToast.dataset.visible = "true";
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      copyToast.dataset.visible = "false";
    }, 2400);
  }

  if (shareBtn && shareLabel) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "Duilio Luz | DLuz Digital e Canais Oficiais",
        text: "Links oficiais de Duilio Luz, DLuz Digital, DLuz GG e DLuz Games.",
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // User canceled native share or unsupported context
        }
      }

      try {
        await navigator.clipboard.writeText("https://contato.dluz.com.br");
        shareBtn.dataset.copied = "true";
        shareLabel.textContent = "Copiado";
        showToast("Link contato.dluz.com.br copiado");

        if (copiedResetTimer) window.clearTimeout(copiedResetTimer);
        copiedResetTimer = window.setTimeout(() => {
          shareBtn.dataset.copied = "false";
          shareLabel.textContent = "Compartilhar";
        }, 2200);
      } catch {
        showToast("contato.dluz.com.br");
      }
    });
  }
})();
