// Claude preview only (build.py --preview puts it on every page). The preview's main page is a small frame holder
// (clients/zs-redesign/preview/shell.html): Claude opens links on its main page outside Claude, so the site runs
// inside that frame. This tells the holder which page is showing (so the address follows it), and sends links between
// our own pages through it, so moving around never leaves Claude. Links to other sites, links that open a new tab and
// anything a page handles itself (the Get started popup, links to a spot on the same page) are left alone.
(() => {
  let S = null;
  try { if (window.parent !== window) S = window.parent.zsShell || null; } catch (e) { S = null; }
  if (!S) return;
  S.at(location.href);
  addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-start')) return;
    let u; try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (!/^https?:$/.test(u.protocol)) return;
    // other sites (the Whop checkout...) open in a new tab, as they did before; inside the frame they would refuse to load
    if (u.origin !== location.origin) { a.target = '_blank'; a.rel = 'noopener'; return; }
    if (u.pathname === location.pathname && u.search === location.search) return;   // a spot on this same page
    e.preventDefault();
    S.go(u.href);
  });
})();
