// Vitrin sayfasının üç küçük işi: tema düğmesi, bölümlerin görünüme girince belirmesi
// ve yan gezintide bulunulan bölümün işaretlenmesi. Kütüphane kullanmaz; betik çalışmasa da sayfa okunur.
(function () {
  var kok = document.documentElement;

  // 1) Tema düğmesi: koyu ile açık arasında geçer, seçimi tarayıcıda saklar.
  var dugme = document.querySelector('.tema-dugme');
  function dugmeyiGuncelle() {
    var acik = kok.getAttribute('data-theme') === 'light';
    dugme.setAttribute('aria-pressed', acik ? 'true' : 'false');
    dugme.querySelector('.tema-dugme-yazi').textContent = acik ? 'Koyu tema' : 'Açık tema';
    dugme.querySelector('use').setAttribute('href', acik ? '#i-ay' : '#i-gunes');
  }
  if (dugme) {
    dugmeyiGuncelle();
    dugme.addEventListener('click', function () {
      var yeni = kok.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      kok.setAttribute('data-theme', yeni);
      try { localStorage.setItem('vitrin-tema', yeni); } catch (e) { /* saklanamazsa yalnız bu sayfada geçerli olur */ }
      dugmeyiGuncelle();
    });
  }

  // 2) Belirme: öğe görünüme girince bir kez "goruldu" sınıfı alır; geçişi stil dosyası yapar.
  //    Gözlem bir kez tetiklenip bırakıldığı için ekran dışında ya da gizli sekmede çalışan animasyon kalmaz.
  if (kok.classList.contains('hareket')) {
    var gozlem = new IntersectionObserver(function (kayitlar) {
      kayitlar.forEach(function (k) {
        // Görünen ya da kaydırılıp yukarıda bırakılmış (bağlantıyla atlanmış) öğe açılır.
        if (k.isIntersecting || k.boundingClientRect.bottom < 0) {
          k.target.classList.add('goruldu');
          gozlem.unobserve(k.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    document.querySelectorAll('.belir, .hesap').forEach(function (e) { gozlem.observe(e); });
  }

  // 3) Gezinti: ekranın ortasındaki bölümün bağlantısı aria-current ile işaretlenir.
  var baglantilar = {};
  document.querySelectorAll('.gezinti a').forEach(function (a) { baglantilar[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var konum = new IntersectionObserver(function (kayitlar) {
      kayitlar.forEach(function (k) {
        if (!k.isIntersecting) return;
        Object.keys(baglantilar).forEach(function (id) { baglantilar[id].removeAttribute('aria-current'); });
        if (baglantilar[k.target.id]) baglantilar[k.target.id].setAttribute('aria-current', 'location');
      });
    }, { rootMargin: '-45% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('main > section').forEach(function (s) { konum.observe(s); });
  }

  window.vitrinHazir = true;
})();
