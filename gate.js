/* Team passcode gate for theliversurgeons.com.
   Add <script src="/gate.js"></script> as the first thing in <head> of any page to protect it.
   This keeps casual visitors out; it is not real security (the repo is public).
   To change the passcode, replace HASH with the SHA-256 of "theliversurgeons|NEWPASSCODE".
   Changing it signs everyone out. */
(function () {
  var HASH = 'e616502ea6b392e48033ed945394a658b870684dd823db1a9cb199a4a64a418e';
  var KEY = 'tls_team_access';
  function get() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } }
  window.TLS_GATE = {
    hash: HASH,
    key: KEY,
    ok: function () { return get() === HASH; },
    signOut: function () {
      try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {}
      location.replace('/login.html');
    }
  };
  if (/\/login(\.html)?$/.test(location.pathname)) return;
  if (!window.TLS_GATE.ok()) {
    location.replace('/login.html?next=' + encodeURIComponent(location.pathname + location.search + location.hash));
  }
})();
