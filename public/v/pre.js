// Navigateurs de télé : rendu allégé, sans techniques gourmandes
if (/TV|Tizen|Web0S|webOS|CrKey|AFT[A-Z]|BRAVIA|SmartTV|HbbTV/i.test(navigator.userAgent)) window.NEWT_STB = 1;
window.NEWT_BARK = '/v/aboiement.mp3';
// moitié d'écran du duel
if (location.pathname === '/duo') {
  window.NEWT_STB = 1; window.NEWT_PX = 1.1e6; window.NEWT_DUO = 1; document.documentElement.classList.add('half');
  if (/p=2/.test(location.search)) { window.NEWT_P2 = 1; window.NEWT_COAT = 1; window.NEWT_NAME = 'Moka'; }
}
