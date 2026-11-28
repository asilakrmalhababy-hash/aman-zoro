(function () {
  function openWhyModal() {
    var existing = document.getElementById('zd7WhyOverlay');
    if (existing) existing.remove();

    var isEn = document.documentElement.lang === 'en';
    var title = isEn ? 'Why ZORO SECURITY Exists' : 'لماذا تواجدنا؟';
    var hook = isEn
      ? 'Every single day, millions of private messages, personal photos, and suspicious links pass through our phones—and one careless click is all it takes to lose your privacy forever.'
      : 'كل يوم تمر من جوالك صور خاصة، رسائل حساسة، وروابط تبدو عادية… وضغطة واحدة غلط كفيلة تكشف خصوصيتك أو تسحب بياناتك للأبد.';
    var body1 = isEn
      ? 'Most "free" security websites either ask you to upload your private files to unknown servers, bury you in ads, or require an expert degree just to protect one photo.'
      : 'أغلب المواقع "المجانية" يا إما ترفع ملفاتك الخاصة لسيرفرات مجهولة، يا إما تغرقك إعلانات، يا إما تعقّدك وكأن الحماية حكر على الخبراء فقط.';
    var body2 = isEn
      ? 'That is why we built ZORO SECURITY: a fast, clean, Arabic-first digital fortress where encryption, scam detection, image privacy, and security tools happen right in your hands—instantly, simply, and even offline.'
      : 'لهذا السبب وُجدت ZORO للأمان: لتكون درعك الرقمي السريع والبسيط — تشفّر رسائلك وملفاتك، تكشف النصب والروابط الخبيثة، وتنظّف صورك بلمسة واحدة من جهازك مباشرة… بدون تعقيد، بدون استغلال، وحتى بدون إنترنت.';
    var punch = isEn
      ? 'Your privacy is not a luxury. With ZORO, it is your default.'
      : 'خصوصيتك ليست رفاهية — مع ZORO، هي حقك الافتراضي.';
    var closeTxt = isEn ? 'Got it' : 'فهمت، رائع';

    var overlay = document.createElement('div');
    overlay.id = 'zd7WhyOverlay';
    overlay.className = 'zd7-modal-overlay';
    overlay.innerHTML =
      '<div class="zd7-modal-card zd7-why-card" role="dialog" aria-modal="true">' +
        '<div class="zd7-why-badge">!</div>' +
        '<h3 class="zd7-modal-title">' + title + '</h3>' +
        '<p class="zd7-why-hook">' + hook + '</p>' +
        '<p class="zd7-why-p">' + body1 + '</p>' +
        '<p class="zd7-why-p">' + body2 + '</p>' +
        '<div class="zd7-why-punch">' + punch + '</div>' +
        '<button type="button" id="zd7WhyClose" class="zd7-modal-primary">' + closeTxt + '</button>' +
      '</div>';

    document.body.appendChild(overlay);
    function close() { overlay.remove(); }
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.getElementById('zd7WhyClose').addEventListener('click', close);
  }

  function enhanceHero() {
    var hero = document.querySelector('.zd7-hero');
    if (!hero || hero.dataset.whyMounted === '1') return;
    hero.dataset.whyMounted = '1';

    var titleEl = hero.querySelector('.zd7-title');
    var subEl = hero.querySelector('.zd7-sub');
    var txtWrap = hero.querySelector('.zd7-hero-txt');
    var isEn = document.documentElement.lang === 'en';

    if (titleEl) {
      titleEl.innerHTML = isEn ? 'ZORO SECURITY' : '<span dir="ltr" style="display:inline-block;">ZORO</span> للأمان';
    }
    if (subEl) {
      subEl.textContent = isEn ? 'Your Destination for Total Security' : 'وجهتك للأمان التام';
    }
    if (txtWrap && !document.getElementById('zd7WhyBtn')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'zd7WhyBtn';
      btn.className = 'zd7-why-trigger';
      btn.innerHTML =
        '<span class="zd7-why-ex">!</span>' +
        '<span>' + (isEn ? 'Why do we exist?' : 'لماذا نحن تواجدنا؟') + '</span>';
      btn.addEventListener('click', openWhyModal);
      txtWrap.appendChild(btn);
    }
  }

  window.zoroOpenWhyModal = openWhyModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(enhanceHero, 40); });
  } else {
    setTimeout(enhanceHero, 40);
  }
})();
