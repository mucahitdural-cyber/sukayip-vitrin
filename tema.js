// Sayfa çizilmeden önce çalışır: saklanan temayı uygular ve hareketin açılıp açılmayacağına karar verir.
// Böylece açık temayı seçmiş biri önce koyu sayfayı görmez, içerik de önce görünüp sonra gizlenmez.
(function () {
  var kok = document.documentElement;
  kok.classList.add('betik');

  // Tema: kullanıcı seçmediyse koyu kalır.
  try {
    var tema = localStorage.getItem('vitrin-tema');
    if (tema === 'light' || tema === 'dark') kok.setAttribute('data-theme', tema);
  } catch (e) { /* depolama kapalıysa varsayılan tema kalır */ }

  // Hareket: kullanıcı "hareketi azalt" demediyse ve tarayıcı görünürlük gözlemini destekliyorsa açılır.
  var hareketUygun = window.matchMedia && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (hareketUygun && 'IntersectionObserver' in window) {
    kok.classList.add('hareket');
    // Güvenlik: asıl betik 3 saniyede hazır olmazsa gizlenen içerik geri açılır.
    setTimeout(function () { if (!window.vitrinHazir) kok.classList.remove('hareket'); }, 3000);
  }
})();
