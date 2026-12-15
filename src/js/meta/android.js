/* application Android (Capacitor) */
if (window.Capacitor) {
  try {
    Capacitor.Plugins.StatusBar && Capacitor.Plugins.StatusBar.hide();
  } catch (e) {}
  try {
    Capacitor.Plugins.App &&
      Capacitor.Plugins.App.addListener('backButton', () => {
        if ($('dbg').classList.contains('on')) $('dbg').classList.remove('on');
        else if (st === 'play') pause(true);
        else if (st === 'pause') pause(false);
        else if ($('menu').classList.contains('on')) toTitle();
        else if (st === 'over') toTitle();
      });
  } catch (e) {}
}
