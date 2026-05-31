(function () {
  window.__sharcOmidVendorProbe = {
    supported: false,
    events: [],
    listenerEvents: [],
  };

  if (!window.omid3p || typeof window.omid3p.registerSessionObserver !== 'function') {
    return;
  }

  window.__sharcOmidVendorProbe.supported = true;
  window.omid3p.registerSessionObserver(function (event) {
    window.__sharcOmidVendorProbe.events.push(event && event.type ? event.type : 'unknown');
  }, 'doubleverify', 'fixture');

  if (typeof window.omid3p.addEventListener === 'function') {
    window.omid3p.addEventListener('impression', function (event) {
      window.__sharcOmidVendorProbe.listenerEvents.push(event && event.type ? event.type : 'unknown');
    });
  }
})();
