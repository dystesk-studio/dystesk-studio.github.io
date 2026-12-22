// Covalence : bouton selon le telephone + suivi de la source (?src=)
(function () {
  var IOS_ID = '6842084475';
  var PLAY_ID = 'fr.covalence.app';
  // Jeton fournisseur App Store Connect (App Analytics > Campagnes). Vide = pas de suivi Apple.
  var APPLE_PT = '129841741';

  var ok = ['tiktok', 'insta', 'yt', 'flash', 'pin-en', 'pin-fr'];
  var src = 'site';
  try {
    var s = new URLSearchParams(location.search).get('src');
    if (s && ok.indexOf(s.toLowerCase()) >= 0) src = s.toLowerCase();
  } catch (e) {}

  var ios = APPLE_PT
    ? 'https://apps.apple.com/app/apple-store/id' + IOS_ID + '?pt=' + encodeURIComponent(APPLE_PT) + '&ct=' + src + '&mt=8'
    : 'https://apps.apple.com/fr/app/id' + IOS_ID;
  var play = 'https://play.google.com/store/apps/details?id=' + PLAY_ID +
    '&referrer=' + encodeURIComponent('utm_source=' + src + '&utm_medium=social&utm_campaign=covalence');

  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);
  var isAndroid = /Android/i.test(ua);

  if (!isIOS && !isAndroid) document.body.classList.add('desk');

  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  if (en) play += '&hl=en';
  var mainUrl = isAndroid ? play : ios;
  var otherUrl = isAndroid ? ios : play;
  var mainLabel = en ? (isAndroid ? 'Get it on Google Play' : 'Download on the App Store')
                     : (isAndroid ? 'Disponible sur Google Play' : "Télécharger sur l'App Store");
  var otherLabel = en ? (isAndroid ? 'Also on the App Store' : 'Also on Google Play')
                      : (isAndroid ? "Aussi disponible sur l'App Store" : 'Aussi disponible sur Google Play');

  var q = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  q('[data-store="main"]').forEach(function (a) { a.href = mainUrl; a.textContent = mainLabel; });
  q('[data-store="other"]').forEach(function (a) { a.href = otherUrl; a.textContent = otherLabel; });
  q('[data-store="ios"]').forEach(function (a) { a.href = ios; });
  q('[data-store="android"]').forEach(function (a) { a.href = play; });
})();
