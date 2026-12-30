document.addEventListener('DOMContentLoaded', ()=> {
   const toggle=document.querySelector('.menu-toggle'), links=document.querySelector('.navlinks');
   const dropdowns=[...document.querySelectorAll('.dropdown')];
   if(toggle) toggle.addEventListener('click', ()=> {
    const on=links.classList.toggle('show');toggle.setAttribute('aria-expanded', on?'true':'false')
});
   dropdowns.forEach(drop=> {
      const button=drop.querySelector('.navbutton');
      const close=()=> {
      drop.classList.remove('open');if(button)button.setAttribute('aria-expanded', 'false')
};
      const open=()=> {
         dropdowns.forEach(item=> {
            if(item!==drop) {
          item.classList.remove('open');const other=item.querySelector('.navbutton');if(other)other.setAttribute('aria-expanded', 'false')
}
});
         drop.classList.add('open');if(button)button.setAttribute('aria-expanded', 'true');
};
      drop.addEventListener('mouseenter', open);
      drop.addEventListener('mouseleave', ()=> {
      if(!drop.matches(':focus-within'))close()
});
      drop.addEventListener('focusin', open);
      drop.addEventListener('focusout', ()=> {
      requestAnimationFrame(()=> {
        if(!drop.matches(':focus-within')&&!drop.matches(':hover'))close()
})
});
      if(button) button.addEventListener('click', ()=> {
         if(window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
         const on=!drop.classList.contains('open');
         dropdowns.forEach(item=> {
        item.classList.remove('open');const b=item.querySelector('.navbutton');if(b)b.setAttribute('aria-expanded', 'false')
});
         if(on)open();
});
});
   document.addEventListener('click', e=> {
    if(!e.target.closest('.dropdown')) dropdowns.forEach(drop=> {
      drop.classList.remove('open');const b=drop.querySelector('.navbutton');if(b)b.setAttribute('aria-expanded', 'false')
})
});
   document.addEventListener('keydown', e=> {
    if(e.key==='Escape') dropdowns.forEach(drop=> {
      drop.classList.remove('open');const b=drop.querySelector('.navbutton');if(b)b.setAttribute('aria-expanded', 'false')
})
});
});
document.addEventListener('DOMContentLoaded', ()=> {
   const modal=document.createElement('div');
   modal.className='lightbox';
   modal.hidden=true;
   modal.setAttribute('role', 'dialog');
   modal.setAttribute('aria-modal', 'true');
   modal.setAttribute('aria-label', '原尺寸圖片檢視');
   modal.innerHTML='<button class="lightbox-close" type="button" aria-label="關閉原尺寸圖片"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6L18 18M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><div class="lightbox-stage" tabindex="0"><img alt=""></div><div class="lightbox-caption" aria-live="polite"></div>';
   document.body.append(modal);
   const closeButton=modal.querySelector('.lightbox-close');
   const stage=modal.querySelector('.lightbox-stage');
   const fullImage=stage.querySelector('img');
   const caption=modal.querySelector('.lightbox-caption');
   const download=document.createElement('a');
   download.className='lightbox-download';
   download.textContent='下載原圖 ↗';
   download.setAttribute('download','');
   download.target='_blank';
   download.rel='noopener';
   let lastTrigger=null;
   const close=()=> {
    if(modal.hidden)return;modal.hidden=true;document.body.classList.remove('lightbox-open');fullImage.removeAttribute('src');if(lastTrigger&&lastTrigger.isConnected)lastTrigger.focus();
};
   const open=(thumb)=> {
      lastTrigger=thumb;
      fullImage.alt=thumb.alt||'原尺寸圖片';
      fullImage.src=thumb.currentSrc||thumb.src;
      const figcaption=thumb.closest('figure')?.querySelector('figcaption');
      caption.textContent=figcaption?figcaption.innerText.trim():(thumb.alt||'點擊右上角 × 關閉圖片');
      download.href=fullImage.src;
      caption.append(download);
      modal.hidden=false;
      document.body.classList.add('lightbox-open');
      closeButton.focus();
};
   closeButton.addEventListener('click', close);
   modal.addEventListener('click', e=> {
    if(e.target===modal)close();
});
   document.addEventListener('keydown', e=> {
    if(e.key==='Escape'&&!modal.hidden)close();
});
   [...document.images].filter(img=>!img.closest('.lightbox')).forEach(img=> {
      img.tabIndex=0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-haspopup', 'dialog');
      img.setAttribute('aria-label', (img.alt?img.alt+'，':'')+'點擊查看原尺寸圖片');
      img.addEventListener('click', e=> {
      e.preventDefault();e.stopPropagation();open(img);
});
      img.addEventListener('keydown', e=> {
      if(e.key==='Enter'||e.key===' ') {
        e.preventDefault();open(img);
}
});
});
});
// Choose stacked or side-by-side layout from each photo's intrinsic aspect ratio.
document.addEventListener('DOMContentLoaded', ()=> {
   const classify=img=> {
    const row=img.closest('.story-row');if(!row||!img.naturalWidth||!img.naturalHeight)return;const wide=img.naturalWidth/img.naturalHeight>=16/9;row.classList.toggle('is-wide', wide);row.classList.toggle('is-inline', !wide);
};
   document.querySelectorAll('.story-row .story-image img').forEach(img=> {
    img.addEventListener('load', ()=>classify(img));if(img.complete)classify(img);
});
});
// Homepage carousel: ten seconds per slide, controlled by the explicit pause button.
document.addEventListener('DOMContentLoaded', ()=> {
   const carousel=document.querySelector('.hero-carousel');if(!carousel)return;
   const slides=[...carousel.querySelectorAll('.carousel-slide')], dots=[...carousel.querySelectorAll('.carousel-dot')], prev=carousel.querySelector('.carousel-prev'), next=carousel.querySelector('.carousel-next'), toggle=carousel.querySelector('.carousel-toggle'), progress=carousel.querySelector('.carousel-progress'), fill=carousel.querySelector('.carousel-progress-fill');
   const duration=10000;let current=0, userPaused=false, hidden=document.hidden, frame=0, startedAt=0, elapsed=0;
   const updateProgress=value=> {
    const percent=Math.floor(value*100);fill.style.transform='scaleX('+value+')';progress.setAttribute('aria-valuenow', String(percent));
};
   const render=(idx, reset=true)=> {
    current=(idx+slides.length)%slides.length;slides.forEach((slide, n)=> {
      slide.hidden=n!==current;slide.setAttribute('aria-hidden', String(n!==current));
});dots.forEach((dot, n)=> {
      dot.classList.toggle('is-current', n===current);dot.setAttribute('aria-current', String(n===current));
});if(reset) {
      elapsed=0;startedAt=0;updateProgress(0);
}
};
   const stop=()=> {
    if(frame)cancelAnimationFrame(frame);frame=0;if(startedAt) {
      elapsed+=performance.now()-startedAt;startedAt=0;
}
};
   const tick=now=> {
    if(!startedAt)startedAt=now;const fraction=Math.min(1, (elapsed+now-startedAt)/duration);updateProgress(fraction);if(fraction>=1) {
      render(current+1, false);elapsed=0;startedAt=now;
}
    frame=requestAnimationFrame(tick);
};
   const schedule=()=> {
    stop();if(!userPaused&&!hidden)frame=requestAnimationFrame(tick);
};
   const manualStep=delta=> {
    stop();render(current+delta);schedule();
};
   const manualSelect=idx=> {
    stop();render(idx);schedule();
};
   prev.addEventListener('click', ()=>manualStep(-1));next.addEventListener('click', ()=>manualStep(1));dots.forEach((dot, n)=>dot.addEventListener('click', ()=>manualSelect(n)));
   toggle.addEventListener('click', ()=> {
    userPaused=!userPaused;toggle.setAttribute('aria-pressed', String(userPaused));toggle.textContent=userPaused?'播放輪播':'暫停輪播';schedule();
});toggle.setAttribute('aria-pressed', 'false');toggle.textContent='暫停輪播';
   carousel.addEventListener('keydown', e=> {
    if(e.key==='ArrowLeft') {
      e.preventDefault();manualStep(-1);
}
    else if(e.key==='ArrowRight') {
      e.preventDefault();manualStep(1);
}
});
   document.addEventListener('visibilitychange', ()=> {
    hidden=document.hidden;schedule();
});schedule();
});


/* === Added Interactive Features === */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Reading progress bar
    var bar = document.createElement('div');
    bar.className = 'reading-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    // 2. Back to top button
    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'back-to-top-btn';
    topBtn.setAttribute('aria-label', '返回頁面頂部');
    topBtn.textContent = '↑';
    document.body.appendChild(topBtn);

    function onScroll() {
      var doc = document.documentElement;
      var scrollTop = window.scrollY || doc.scrollTop || 0;
      var maxScroll = (doc.scrollHeight - window.innerHeight) || 1;
      var pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      bar.style.width = pct.toFixed(1) + '%';
      if (scrollTop > 280) {
        topBtn.classList.add('is-visible');
      } else {
        topBtn.classList.remove('is-visible');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 3. Copy address buttons inside map sections
    var copyBtns = document.querySelectorAll('.copy-addr-btn');
    copyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var addr = btn.getAttribute('data-address') || '';
        if (!addr) return;
        var orig = btn.textContent;
        function done() {
          btn.textContent = '已複製地址 ✓';
          setTimeout(function () { btn.textContent = orig; }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(done).catch(function () {
            window.prompt('請複製以下地址：', addr);
          });
        } else {
          window.prompt('請複製以下地址：', addr);
        }
      });
    });
  });
})();


/* === Enhanced Interactive Walking Journal Suite === */
(function () {
  var STORAGE_LIST = 'sanmin_walking_list_v1';
  var STORAGE_FONT = 'sanmin_font_scale_v1';
  var STORAGE_DARK = 'sanmin_dark_mode_v1';

  var KEYWORDS = {
    'overview': '三民區 概覽 地圖 介紹 認識三民 高雄',
    'history': '歷史 沿革 三塊厝 鐵道 庄頭',
    'community-culture': '傳統聚落 地方文化 七大聚落 廟埕 街巷',
    'science-museum': '國立科學工藝博物館 科工館 展覽 科學 親子 九如一路 C30',
    'love-river-heart': '愛河之心 如意橋 夜景 水岸 博愛一路 R13 C24',
    'wetland-brickkiln': '中都濕地 濕地公園 紅樹林 賞鳥 吊橋 同盟三路',
    'railway-greenway': '後驛 成衣批發 安寧街 彩繪天空傘 R12',
    'golden-lion-lake': '金獅湖 蝴蝶園 散步 湖畔 覆鼎金 雙湖森林公園',
    'hakka-brickyard': '客家文化園區 客家文物館 三合院 同盟二路 客語',
    'light-tower': '光之塔 三民一號公園 電塔 彩虹 夜景 公共藝術',
    'railway': '鐵道文化 三塊厝舊站 1908 木造車站 古蹟 火車',
    'brickkiln': '中都磚窯 唐榮磚窯廠 國定古蹟 八卦窯 煙囪 倒焰窯',
    'temple-jade': '玉皇宮 天公廟 玉皇大帝 河北二路 正月初九',
    'temple-sanfeng': '三鳳宮 三太子 中壇元帥 潘麗水 燈籠 謝自南 河北二路',
    'temple-dagang': '大港保安宮 保生大帝 十全一路 高醫',
    'temple-yimin': '褒忠義民廟 義民爺 客家 褒忠街 義民節',
    'temple-chaotian': '灣子內朝天宮 媽祖 天上聖母 鼎山街 C27',
    'temple-fudingjin': '覆鼎金保安宮 太子爺 金獅湖 石獅橋 鼎金一巷',
    'temple-daode': '道德院 太上道祖 太乙救苦天尊 道教圖書館 金獅湖',
    'sanfeng-market': '三鳳中街 南北貨 年貨大街 烏魚子 香菇 堅果 肉乾 必買 推薦',
    'local-food': '在地美食 小吃 早餐 麵食 肉燥飯 鴨肉飯 甜點 咖啡 市場',
    'bus-metro': '交通資訊 公車 時刻表 捷運 輕軌 路線圖 YouBike 高雄車站 iBus',
    'author': '關於作者 關於本站',
    'references': '參考資料 圖片來源 參考文獻'
  };

  function isPagesDir() {
    return /\/pages\//.test(window.location.pathname);
  }

  function pageHref(slug) {
    return isPagesDir() ? (slug + '.html') : ('pages/' + slug + '.html');
  }

  function currentSlug() {
    var m = window.location.pathname.match(/\/pages\/([^/]+)\.html$/);
    return m ? m[1] : 'index';
  }

  function getToast() {
    var el = document.querySelector('.sanmin-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'sanmin-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = getToast();
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 2200);
  }

  function loadList() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_LIST) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveList(list) {
    try {
      localStorage.setItem(STORAGE_LIST, JSON.stringify(list));
    } catch (e) {}
  }

  function applyReadingPrefs() {
    var scale = parseFloat(localStorage.getItem(STORAGE_FONT) || '1');
    if (scale >= 0.9 && scale <= 1.25) {
      document.documentElement.style.fontSize = Math.round(scale * 100) + '%';
    }
    if (localStorage.getItem(STORAGE_DARK) === '1') {
      document.documentElement.classList.add('sanmin-dark-mode');
    }
  }
  applyReadingPrefs();

  document.addEventListener('DOMContentLoaded', function () {
    var slug = currentSlug();
    var h1 = document.querySelector('main h1');
    var pageTitle = h1 ? h1.textContent.trim() : document.title.replace(/｜.*$/, '').trim();

    // Build searchable index from window.SANMIN_TOPICS
    var allPages = [];
    if (Array.isArray(window.SANMIN_TOPICS)) {
      window.SANMIN_TOPICS.forEach(function (topic) {
        (topic.pages || []).forEach(function (p) {
          if (p.slug === 'youbike') return; // redirected to bus-metro
          allPages.push({
            slug: p.slug,
            title: p.title,
            topic: topic.name,
            intro: topic.intro || '',
            keywords: (p.title + ' ' + topic.name + ' ' + (KEYWORDS[p.slug] || '')).toLowerCase()
          });
        });
      });
    }

    // 1. Enhance Lightbox with Prev / Next gallery navigation
    var modal = document.querySelector('.lightbox');
    if (modal) {
      var galleryImgs = Array.prototype.slice.call(document.images).filter(function (img) {
        return !img.closest('.lightbox') && !img.closest('.overview-hero-image');
      });
      if (galleryImgs.length > 1) {
        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'lightbox-nav lightbox-prev';
        prevBtn.setAttribute('aria-label', '上一張圖片');
        prevBtn.textContent = '‹';
        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'lightbox-nav lightbox-next';
        nextBtn.setAttribute('aria-label', '下一張圖片');
        nextBtn.textContent = '›';
        modal.appendChild(prevBtn);
        modal.appendChild(nextBtn);

        var currentGalleryIdx = -1;
        function syncIndex() {
          var fullImg = modal.querySelector('.lightbox-stage img');
          if (!fullImg) return;
          currentGalleryIdx = galleryImgs.findIndex(function (g) {
            return (g.currentSrc || g.src) === fullImg.src;
          });
          var showNav = currentGalleryIdx !== -1 && galleryImgs.length > 1;
          prevBtn.hidden = !showNav;
          nextBtn.hidden = !showNav;
        }
        function stepGallery(delta) {
          if (currentGalleryIdx === -1) return;
          var nextIdx = (currentGalleryIdx + delta + galleryImgs.length) % galleryImgs.length;
          galleryImgs[nextIdx].click();
          setTimeout(syncIndex, 0);
        }
        galleryImgs.forEach(function (g) {
          g.addEventListener('click', function () { setTimeout(syncIndex, 0); });
        });
        prevBtn.addEventListener('click', function (e) { e.stopPropagation(); stepGallery(-1); });
        nextBtn.addEventListener('click', function (e) { e.stopPropagation(); stepGallery(1); });
        document.addEventListener('keydown', function (e) {
          if (modal.hidden) return;
          if (e.key === 'ArrowLeft') { e.preventDefault(); stepGallery(-1); }
          if (e.key === 'ArrowRight') { e.preventDefault(); stepGallery(1); }
        });
      }
    }

    // 2. Floating Utility Dock (Zero layout shift)
    var dock = document.createElement('div');
    dock.className = 'sanmin-fab-dock';
    dock.setAttribute('aria-label', '導覽輔助工具');

    var menu = document.createElement('div');
    menu.className = 'sanmin-fab-menu';
    menu.hidden = true;

    // 2a. Search button
    var searchBtn = document.createElement('button');
    searchBtn.type = 'button';
    searchBtn.className = 'sanmin-fab-btn';
    searchBtn.innerHTML = '🔍 全站搜尋';
    searchBtn.title = '快速搜尋全站（快捷鍵 /）';

    // 2b. Walking checklist button
    var listBtn = document.createElement('button');
    listBtn.type = 'button';
    listBtn.className = 'sanmin-fab-btn';

    // 2c. Save current page to walking list (only on content subpages)
    var savePageBtn = null;
    if (slug !== 'index' && slug !== 'author' && slug !== 'references') {
      savePageBtn = document.createElement('button');
      savePageBtn.type = 'button';
      savePageBtn.className = 'sanmin-fab-btn';
    }

    // 2d. Quick TOC button (if page has >= 2 h2s)
    var headings = Array.prototype.slice.call(document.querySelectorAll('main h2'));
    var tocBtn = null;
    var tocPopover = null;
    if (headings.length >= 2) {
      tocBtn = document.createElement('button');
      tocBtn.type = 'button';
      tocBtn.className = 'sanmin-fab-btn';
      tocBtn.innerHTML = '📑 章節目錄';

      tocPopover = document.createElement('div');
      tocPopover.className = 'sanmin-toc-popover';
      tocPopover.hidden = true;
      var tocHtml = '<h4>本頁快速跳轉</h4>';
      headings.forEach(function (h, i) {
        if (!h.id) h.id = 'sec-heading-' + (i + 1);
        tocHtml += '<a href="#' + h.id + '">' + h.textContent.trim() + '</a>';
      });
      tocPopover.innerHTML = tocHtml;
      document.body.appendChild(tocPopover);

      tocBtn.addEventListener('click', function () {
        tocPopover.hidden = !tocPopover.hidden;
      });
      tocPopover.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') tocPopover.hidden = true;
      });
    }

    // 2e. Font size & Dark mode buttons
    var fontBtn = document.createElement('button');
    fontBtn.type = 'button';
    fontBtn.className = 'sanmin-fab-btn';
    fontBtn.innerHTML = '🔤 字體大小';

    var darkBtn = document.createElement('button');
    darkBtn.type = 'button';
    darkBtn.className = 'sanmin-fab-btn';
    function syncDarkLabel() {
      var isDark = document.documentElement.classList.contains('sanmin-dark-mode');
      darkBtn.innerHTML = isDark ? '☀️ 日間模式' : '🌙 深色閱讀';
    }
    syncDarkLabel();

    // 2f. Share link button
    var shareBtn = document.createElement('button');
    shareBtn.type = 'button';
    shareBtn.className = 'sanmin-fab-btn';
    shareBtn.innerHTML = '🔗 複製連結';

    // Assemble menu
    menu.appendChild(searchBtn);
    if (savePageBtn) menu.appendChild(savePageBtn);
    menu.appendChild(listBtn);
    if (tocBtn) menu.appendChild(tocBtn);
    menu.appendChild(fontBtn);
    menu.appendChild(darkBtn);
    menu.appendChild(shareBtn);

    // Main toggle button
    var mainFab = document.createElement('button');
    mainFab.type = 'button';
    mainFab.className = 'sanmin-fab-btn';
    mainFab.setAttribute('aria-expanded', 'false');
    mainFab.innerHTML = '🧰 導覽工具';

    dock.appendChild(menu);
    dock.appendChild(mainFab);
    document.body.appendChild(dock);

    mainFab.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      mainFab.setAttribute('aria-expanded', open ? 'true' : 'false');
      mainFab.innerHTML = open ? '✕ 收合工具' : '🧰 導覽工具';
      if (!open && tocPopover) tocPopover.hidden = true;
    });

    // Font size cycle: 100% -> 112% -> 124% -> 92% -> 100%
    var scales = [1, 1.12, 1.24, 0.92];
    fontBtn.addEventListener('click', function () {
      var cur = parseFloat(localStorage.getItem(STORAGE_FONT) || '1');
      var idx = scales.findIndex(function (s) { return Math.abs(s - cur) < 0.02; });
      var next = scales[(idx + 1) % scales.length];
      localStorage.setItem(STORAGE_FONT, String(next));
      document.documentElement.style.fontSize = Math.round(next * 100) + '%';
      showToast('字體大小已調整為 ' + Math.round(next * 100) + '%');
    });

    darkBtn.addEventListener('click', function () {
      var isDark = document.documentElement.classList.toggle('sanmin-dark-mode');
      localStorage.setItem(STORAGE_DARK, isDark ? '1' : '0');
      syncDarkLabel();
      showToast(isDark ? '已切換至深色閱讀模式' : '已切換回日間模式');
    });

    shareBtn.addEventListener('click', function () {
      var text = pageTitle + '｜漫步三民 ' + window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          showToast('已複製本頁連結 ✓');
        }).catch(function () {
          window.prompt('請複製本頁連結：', window.location.href);
        });
      } else {
        window.prompt('請複製本頁連結：', text);
      }
    });

    // 3. Full-Site Search Modal
    var searchBackdrop = document.createElement('div');
    searchBackdrop.className = 'sanmin-modal-backdrop';
    searchBackdrop.hidden = true;
    searchBackdrop.innerHTML =
      '<div class="sanmin-modal" role="dialog" aria-modal="true" aria-label="全站快速搜尋">' +
        '<div class="sanmin-modal-head"><h3>🔍 全站快速搜尋（快捷鍵 /）</h3><button type="button" class="sanmin-modal-close" aria-label="關閉搜尋">✕</button></div>' +
        '<input type="search" class="sanmin-search-input" placeholder="輸入景點、廟宇、美食或交通關鍵字（例如：三鳳中街、科工館、輕軌）…" autocomplete="off">' +
        '<div class="sanmin-hot-tags" aria-label="熱門關鍵字">' +
          '<span class="sanmin-hot-label">熱門：</span>' +
          ['三鳳中街', '愛河之心', '燒麻糬', '捷運', '中都窯廠', '金獅湖'].map(function (t) {
            return '<button type="button" class="sanmin-hot-chip" data-kw="' + t + '">' + t + '</button>';
          }).join('') +
        '</div>' +
        '<div class="sanmin-modal-body"></div>' +
      '</div>';
    document.body.appendChild(searchBackdrop);

    var searchInput = searchBackdrop.querySelector('.sanmin-search-input');
    var searchResults = searchBackdrop.querySelector('.sanmin-modal-body');
    var selectedIdx = 0;

    searchBackdrop.querySelector('.sanmin-hot-tags').addEventListener('click', function (e) {
      var chip = e.target.closest('.sanmin-hot-chip');
      if (!chip) return;
      searchInput.value = chip.getAttribute('data-kw') || '';
      renderSearch(searchInput.value);
      searchInput.focus();
    });

    function renderSearch(q) {
      var kw = (q || '').trim().toLowerCase();
      var matches = allPages.filter(function (p) {
        return !kw || p.keywords.indexOf(kw) !== -1 || p.intro.toLowerCase().indexOf(kw) !== -1;
      });
      selectedIdx = 0;
      if (!matches.length) {
        searchResults.innerHTML = '<p style="margin:12px 4px;color:#666;font-size:.9rem;">找不到符合「' + kw.replace(/</g, '&lt;') + '」的頁面，請試試其他關鍵字。</p>';
        return;
      }
      searchResults.innerHTML = matches.map(function (p, i) {
        return '<a class="sanmin-search-item' + (i === 0 ? ' is-selected' : '') + '" href="' + pageHref(p.slug) + '">' +
          '<div><div class="sanmin-search-title">' + p.title + '</div><div class="sanmin-search-desc">' + p.intro + '</div></div>' +
          '<span class="sanmin-search-tag">' + p.topic + '</span>' +
        '</a>';
      }).join('');
    }

    function openSearch() {
      searchBackdrop.hidden = false;
      renderSearch(searchInput.value);
      setTimeout(function () { searchInput.focus(); searchInput.select(); }, 20);
    }
    function closeSearch() {
      searchBackdrop.hidden = true;
    }

    searchBtn.addEventListener('click', openSearch);
    searchBackdrop.querySelector('.sanmin-modal-close').addEventListener('click', closeSearch);
    searchBackdrop.addEventListener('click', function (e) { if (e.target === searchBackdrop) closeSearch(); });
    searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
    searchInput.addEventListener('keydown', function (e) {
      var items = searchResults.querySelectorAll('.sanmin-search-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[selectedIdx]) window.location.href = items[selectedIdx].getAttribute('href');
        return;
      } else {
        return;
      }
      items.forEach(function (it, idx) { it.classList.toggle('is-selected', idx === selectedIdx); });
      if (items[selectedIdx]) items[selectedIdx].scrollIntoView({ block: 'nearest' });
    });

    // Global keyboard shortcut: "/" or Ctrl+K
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var inField = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable);
      if ((e.key === '/' && !inField) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        if (!searchBackdrop.hidden) closeSearch();
        if (!listBackdrop.hidden) listBackdrop.hidden = true;
        if (tocPopover && !tocPopover.hidden) tocPopover.hidden = true;
      }
    });

    // 4. Walking Checklist Drawer Modal
    var listBackdrop = document.createElement('div');
    listBackdrop.className = 'sanmin-modal-backdrop';
    listBackdrop.hidden = true;
    listBackdrop.innerHTML =
      '<div class="sanmin-modal" role="dialog" aria-modal="true" aria-label="我的散步清單">' +
        '<div class="sanmin-modal-head"><h3>🗺️ 我的三民散步清單</h3><button type="button" class="sanmin-modal-close" aria-label="關閉清單">✕</button></div>' +
        '<div class="sanmin-modal-body"></div>' +
        '<div class="sanmin-modal-foot">' +
          '<button type="button" class="sanmin-tool-btn sanmin-copy-plan">📋 複製行程（附地圖）</button>' +
          '<button type="button" class="sanmin-tool-btn sanmin-print-plan">🖨️ 列印旅遊小卡</button>' +
          '<button type="button" class="sanmin-tool-btn sanmin-clear-plan">清空清單</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(listBackdrop);

    var listBody = listBackdrop.querySelector('.sanmin-modal-body');

    function itemMapUrl(it) {
      if (it.mapUrl) return it.mapUrl;
      var q = it.title.replace(/^[^\u4e00-\u9fffA-Za-z0-9]+/, '').trim() + ' 高雄 三民區';
      return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
    }

    function syncListButtons() {
      var list = loadList();
      listBtn.innerHTML = '🗺️ 散步清單 <span class="sanmin-fab-badge">' + list.length + '</span>';
      if (savePageBtn) {
        var exists = list.some(function (it) { return it.slug === slug; });
        savePageBtn.classList.toggle('is-active', exists);
        savePageBtn.innerHTML = exists ? '★ 已加入清單' : '☆ 加入散步清單';
      }
      document.dispatchEvent(new CustomEvent('sanmin:list-updated', { detail: { list: list } }));
    }

    window.addEventListener('sanmin:sync-list', function () {
      syncListButtons();
    });

    function renderListModal() {
      var list = loadList();
      if (!list.length) {
        listBody.innerHTML = '<p style="margin:14px 4px;color:#5c6d66;font-size:.92rem;line-height:1.7;">尚未收藏任何地點。瀏覽景點、廟宇、商街或在地美食頁面時，點擊「☆ 加入散步清單／加入行程」即可建立專屬散步行程與打卡進度！</p>';
        return;
      }
      var visited = list.filter(function (it) { return it.visited; }).length;
      var pct = Math.round((visited / list.length) * 100);
      var html = '<div class="sanmin-check-progress">已走訪進度：<strong>' + visited + ' / ' + list.length + '</strong>（' + pct + '%）<div class="sanmin-check-bar"><div class="sanmin-check-bar-fill" style="width:' + pct + '%"></div></div></div>';
      html += list.map(function (it) {
        var safeSlug = String(it.slug).replace(/"/g, '&quot;');
        var linkHtml = it.mapUrl
          ? '<a href="' + it.mapUrl + '" target="_blank" rel="noopener">' + it.title + ' ↗</a>'
          : '<a href="' + pageHref(it.slug) + '">' + it.title + '</a>';
        return '<div class="sanmin-check-row' + (it.visited ? ' is-visited' : '') + '">' +
          '<label><input type="checkbox" data-slug="' + safeSlug + '"' + (it.visited ? ' checked' : '') + '>' +
          linkHtml + '</label>' +
          '<button type="button" class="sanmin-check-del" data-del="' + safeSlug + '" aria-label="移除">移除</button>' +
        '</div>';
      }).join('');
      listBody.innerHTML = html;
    }

    syncListButtons();

    if (savePageBtn) {
      savePageBtn.addEventListener('click', function () {
        var list = loadList();
        var idx = list.findIndex(function (it) { return it.slug === slug; });
        if (idx === -1) {
          list.push({ slug: slug, title: pageTitle, visited: false });
          showToast('已將「' + pageTitle + '」加入散步清單 ★');
        } else {
          list.splice(idx, 1);
          showToast('已從散步清單移除「' + pageTitle + '」');
        }
        saveList(list);
        syncListButtons();
      });
    }

    listBtn.addEventListener('click', function () {
      renderListModal();
      listBackdrop.hidden = false;
    });
    listBackdrop.querySelector('.sanmin-modal-close').addEventListener('click', function () { listBackdrop.hidden = true; });
    listBackdrop.addEventListener('click', function (e) { if (e.target === listBackdrop) listBackdrop.hidden = true; });

    listBody.addEventListener('change', function (e) {
      if (e.target.matches('input[type="checkbox"][data-slug]')) {
        var s = e.target.getAttribute('data-slug');
        var list = loadList();
        list.forEach(function (it) { if (it.slug === s) it.visited = e.target.checked; });
        saveList(list);
        renderListModal();
      }
    });

    listBody.addEventListener('click', function (e) {
      var del = e.target.getAttribute && e.target.getAttribute('data-del');
      if (del) {
        var list = loadList().filter(function (it) { return it.slug !== del; });
        saveList(list);
        syncListButtons();
        renderListModal();
      }
    });

    listBackdrop.querySelector('.sanmin-copy-plan').addEventListener('click', function () {
      var list = loadList();
      if (!list.length) { showToast('清單目前是空的'); return; }
      var txt = '【漫步三民｜我的散步行程】\n' + list.map(function (it, i) {
        return (i + 1) + '. ' + (it.visited ? '[✓] ' : '[ ] ') + it.title + '\n   地圖：' + itemMapUrl(it);
      }).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          showToast('已複製行程表（含 Google 地圖連結）✓');
        }).catch(function () {
          window.prompt('請複製行程表：', txt);
        });
      } else {
        window.prompt('請複製行程表：', txt);
      }
    });

    listBackdrop.querySelector('.sanmin-print-plan').addEventListener('click', function () {
      var list = loadList();
      if (!list.length) { showToast('清單目前是空的，請先加入景點或美食'); return; }
      var sheet = document.getElementById('sanmin-print-sheet');
      if (!sheet) {
        sheet = document.createElement('section');
        sheet.id = 'sanmin-print-sheet';
        sheet.className = 'sanmin-print-sheet';
        document.body.appendChild(sheet);
      }
      var dateStr = new Date().toLocaleDateString('zh-TW');
      sheet.innerHTML =
        '<div class="print-card-head">' +
          '<h1>漫步三民｜個人散步旅遊小卡</h1>' +
          '<p>建立日期：' + dateStr + '　｜　共 ' + list.length + ' 個預定停靠點</p>' +
        '</div>' +
        '<ol class="print-card-list">' +
          list.map(function (it) {
            return '<li><span class="print-box">' + (it.visited ? '☑' : '☐') + '</span>' +
              '<div><strong>' + it.title + '</strong><div class="print-url">' + itemMapUrl(it) + '</div></div></li>';
          }).join('') +
        '</ol>' +
        '<p class="print-card-foot">漫步三民 STROLLING SANMIN — 高雄市三民區地方風土散步指南</p>';
      document.body.classList.add('sanmin-printing-plan');
      listBackdrop.hidden = true;
      setTimeout(function () {
        window.print();
        setTimeout(function () {
          document.body.classList.remove('sanmin-printing-plan');
        }, 500);
      }, 120);
    });

    listBackdrop.querySelector('.sanmin-clear-plan').addEventListener('click', function () {
      if (!loadList().length) return;
      saveList([]);
      syncListButtons();
      renderListModal();
      showToast('已清空散步清單');
    });
  });
})();


/* === Phase 5 UX Enhancements: Active Nav, Route Import, Food Category Filter, Image Fallback, Scroll Reveal === */
(function () {
  var STORAGE_LIST = 'sanmin_walking_list_v1';

  function getSlug() {
    if (window.__SANMIN_SLUG__) return window.__SANMIN_SLUG__;
    var m = window.location.pathname.match(/\/pages\/([^/]+)\.html$/);
    return m ? m[1] : 'index';
  }

  function showMiniToast(msg) {
    var el = document.querySelector('.sanmin-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'sanmin-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(window.__sanminToastTimer);
    window.__sanminToastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2400);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var slug = getSlug();

    // #2 Active Navigation Highlight
    document.querySelectorAll('.navlinks a[href]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var isMatch = (slug === 'index' && /(?:^|\/)index\.html$/.test(href)) ||
                    (slug !== 'index' && href.indexOf(slug + '.html') !== -1);
      if (isMatch) {
        a.classList.add('is-current-page');
        a.setAttribute('aria-current', 'page');
        var dd = a.closest('.dropdown');
        if (dd) dd.classList.add('is-current-group');
      }
    });

    // #20 Curated Route One-Click Import into 散步清單
    document.querySelectorAll('.route-import-btn[data-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        try {
          var stops = JSON.parse(btn.getAttribute('data-route') || '[]');
          var list = JSON.parse(localStorage.getItem(STORAGE_LIST) || '[]');
          var added = 0;
          stops.forEach(function (st) {
            if (!list.some(function (it) { return it.slug === st.slug; })) {
              list.push({ slug: st.slug, title: st.title, visited: false });
              added++;
            }
          });
          localStorage.setItem(STORAGE_LIST, JSON.stringify(list));
          // Update floating badge count if present
          var badge = document.querySelector('.sanmin-fab-badge');
          if (badge) badge.textContent = String(list.length);
          btn.textContent = '★ 已匯入散步清單';
          showMiniToast(added > 0 ? ('已將 ' + added + ' 個景點加入散步清單 ★') : '這條路線的景點都在清單中囉！');
        } catch (e) {}
      });
    });

    // #19 Local Food Unified Category + Area + Keyword Filter & Per-Card Itinerary Button
    if (slug === 'local-food') {
      var sections = Array.prototype.slice.call(document.querySelectorAll('main section')).filter(function (s) {
        return s.querySelector('.food-card');
      });
      sections.forEach(function (s, idx) {
        if (!s.id) s.id = 'food-sec-' + (idx + 1);
      });
      var foodCards = Array.prototype.slice.call(document.querySelectorAll('.food-card'));
      var contentWrap = document.querySelector('.overview-content') || document.querySelector('main');
      var toc = document.querySelector('.overview-toc');

      var activeCat = 'all';
      var activeArea = 'all';
      var activeQuery = '';

      if (sections.length >= 1 && contentWrap && foodCards.length) {
        var panel = document.createElement('div');
        panel.className = 'food-filter-panel';

        // Search input + live count + reset
        var topRow = document.createElement('div');
        topRow.className = 'food-filter-top';
        topRow.innerHTML =
          '<input type="search" class="food-filter-input" placeholder="搜尋店名、料理或路名（例如：肉圓、高醫、燒麻糬）…" aria-label="篩選在地美食店家">' +
          '<div class="food-filter-meta">' +
            '<span class="food-filter-count">目前顯示 <strong>' + foodCards.length + '</strong> / ' + foodCards.length + ' 家</span>' +
            '<button type="button" class="food-filter-reset" hidden>重設篩選</button>' +
          '</div>';
        panel.appendChild(topRow);

        // Category pills
        var catWrap = document.createElement('div');
        catWrap.className = 'food-cat-pills';
        catWrap.setAttribute('aria-label', '依美食分類快速篩選');
        var catLabel = document.createElement('span');
        catLabel.className = 'food-pill-group-label';
        catLabel.textContent = '分類';
        catWrap.appendChild(catLabel);

        var allCatBtn = document.createElement('button');
        allCatBtn.type = 'button';
        allCatBtn.className = 'food-cat-pill is-active';
        allCatBtn.textContent = '全部店家';
        allCatBtn.setAttribute('data-cat', 'all');
        catWrap.appendChild(allCatBtn);

        sections.forEach(function (sec) {
          var h2 = sec.querySelector('h2');
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'food-cat-pill';
          b.textContent = h2.textContent.trim();
          b.setAttribute('data-cat', sec.id);
          catWrap.appendChild(b);
        });
        panel.appendChild(catWrap);

        // Area pills
        var areaOrder = ['三民市場', '高醫／熱河', '火車站周邊', '建工／正興', '鼎金／明誠', '三民其他'];
        var areaWrap = document.createElement('div');
        areaWrap.className = 'food-cat-pills food-area-pills';
        areaWrap.setAttribute('aria-label', '依商圈區域快速篩選');
        var areaLabel = document.createElement('span');
        areaLabel.className = 'food-pill-group-label';
        areaLabel.textContent = '商圈';
        areaWrap.appendChild(areaLabel);

        var allAreaBtn = document.createElement('button');
        allAreaBtn.type = 'button';
        allAreaBtn.className = 'food-cat-pill is-active';
        allAreaBtn.textContent = '全部商圈';
        allAreaBtn.setAttribute('data-area', 'all');
        areaWrap.appendChild(allAreaBtn);

        areaOrder.forEach(function (areaName) {
          var cnt = foodCards.filter(function (c) { return c.getAttribute('data-area') === areaName; }).length;
          if (!cnt) return;
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'food-cat-pill';
          b.textContent = areaName + ' (' + cnt + ')';
          b.setAttribute('data-area', areaName);
          areaWrap.appendChild(b);
        });
        panel.appendChild(areaWrap);

        contentWrap.insertBefore(panel, contentWrap.firstChild);

        var searchEl = topRow.querySelector('.food-filter-input');
        var countEl = topRow.querySelector('.food-filter-count');
        var resetEl = topRow.querySelector('.food-filter-reset');

        function applyFoodFilters() {
          var visibleTotal = 0;
          sections.forEach(function (sec) {
            var catOk = (activeCat === 'all' || sec.id === activeCat);
            var cardsInSec = Array.prototype.slice.call(sec.querySelectorAll('.food-card'));
            var secVisible = 0;
            cardsInSec.forEach(function (card) {
              var areaOk = (activeArea === 'all' || card.getAttribute('data-area') === activeArea);
              var qOk = (!activeQuery || (card.textContent || '').toLowerCase().indexOf(activeQuery) !== -1);
              var show = catOk && areaOk && qOk;
              card.style.display = show ? '' : 'none';
              if (show) {
                secVisible++;
                visibleTotal++;
              }
            });
            sec.style.display = (catOk && (cardsInSec.length === 0 || secVisible > 0)) ? '' : 'none';
          });
          countEl.innerHTML = '目前顯示 <strong>' + visibleTotal + '</strong> / ' + foodCards.length + ' 家';
          resetEl.hidden = (activeCat === 'all' && activeArea === 'all' && !activeQuery);
        }

        catWrap.addEventListener('click', function (e) {
          var btn = e.target.closest('.food-cat-pill');
          if (!btn) return;
          activeCat = btn.getAttribute('data-cat') || 'all';
          catWrap.querySelectorAll('.food-cat-pill').forEach(function (p) { p.classList.toggle('is-active', p === btn); });
          applyFoodFilters();
        });

        areaWrap.addEventListener('click', function (e) {
          var btn = e.target.closest('.food-cat-pill');
          if (!btn) return;
          activeArea = btn.getAttribute('data-area') || 'all';
          areaWrap.querySelectorAll('.food-cat-pill').forEach(function (p) { p.classList.toggle('is-active', p === btn); });
          applyFoodFilters();
        });

        searchEl.addEventListener('input', function () {
          activeQuery = searchEl.value.trim().toLowerCase();
          applyFoodFilters();
        });

        resetEl.addEventListener('click', function () {
          activeCat = 'all';
          activeArea = 'all';
          activeQuery = '';
          searchEl.value = '';
          catWrap.querySelectorAll('.food-cat-pill').forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-cat') === 'all'); });
          areaWrap.querySelectorAll('.food-cat-pill').forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-area') === 'all'); });
          applyFoodFilters();
        });

        // Add area tag + "加入行程" button to every .food-card
        function getSavedList() {
          try { return JSON.parse(localStorage.getItem(STORAGE_LIST) || '[]'); } catch (e) { return []; }
        }
        function syncCardButtons() {
          var saved = getSavedList();
          foodCards.forEach(function (card) {
            var btn = card.querySelector('.food-add-trip-btn');
            if (!btn) return;
            var key = btn.getAttribute('data-food-slug');
            var inList = saved.some(function (it) { return it.slug === key; });
            btn.classList.toggle('is-added', inList);
            btn.textContent = inList ? '★ 已加入行程' : '☆ 加入行程';
          });
        }

        foodCards.forEach(function (card) {
          var copy = card.querySelector('.food-card-copy');
          var h3 = card.querySelector('h3');
          if (!copy || !h3) return;
          var shopName = h3.textContent.trim();
          var area = card.getAttribute('data-area');
          if (area && !card.querySelector('.food-area-badge')) {
            var badge = document.createElement('span');
            badge.className = 'food-area-badge';
            badge.textContent = area;
            h3.insertAdjacentElement('afterend', badge);
          }
          var mapLink = card.querySelector('.food-map-button');
          var mapUrl = mapLink ? mapLink.getAttribute('href') : ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(shopName + ' 高雄 三民區'));
          var foodSlug = 'food:' + shopName;
          var addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'food-add-trip-btn';
          addBtn.setAttribute('data-food-slug', foodSlug);
          addBtn.textContent = '☆ 加入行程';
          addBtn.addEventListener('click', function () {
            var list = getSavedList();
            var idx = list.findIndex(function (it) { return it.slug === foodSlug; });
            if (idx === -1) {
              list.push({ slug: foodSlug, title: '🍜 ' + shopName, visited: false, mapUrl: mapUrl });
              showMiniToast('已將「' + shopName + '」加入散步清單 ★');
            } else {
              list.splice(idx, 1);
              showMiniToast('已從散步清單移除「' + shopName + '」');
            }
            try { localStorage.setItem(STORAGE_LIST, JSON.stringify(list)); } catch (e) {}
            window.dispatchEvent(new Event('sanmin:sync-list'));
            syncCardButtons();
          });
          if (mapLink && mapLink.parentNode) {
            mapLink.insertAdjacentElement('afterend', addBtn);
          } else {
            copy.appendChild(addBtn);
          }
        });

        syncCardButtons();
        document.addEventListener('sanmin:list-updated', syncCardButtons);
      }
    }

    // #7 Graceful Image Error Fallback
    Array.prototype.slice.call(document.images).forEach(function (img) {
      if (img.closest('.lightbox') || img.closest('.overview-hero-image')) return;
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        var box = document.createElement('div');
        box.className = 'img-fallback-box';
        box.textContent = '📷 ' + (img.alt || '圖片暫時無法載入');
        img.style.display = 'none';
        if (img.parentNode) img.parentNode.insertBefore(box, img.nextSibling);
      });
    });

    // #21 Subtle Scroll Reveal Animation
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var targets = document.querySelectorAll('.overview-feature, .route-card, .history-timeline, .villages-grid-section, .quick-info-bar');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-revealed');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
      targets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.95) {
          el.classList.add('sanmin-reveal');
          io.observe(el);
        }
      });
    }
  });
})();
