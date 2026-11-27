/* Lampa Desktop Graphite 1.0.0 — CSS-only add-on for AGNative NG.
 * No network requests, storage, event interception or player changes.
 * Requires AGNative. Remove this plugin and restart to revert.
 */
(function () {
  'use strict';
  const id = 'lampa-desktop-graphite-v1';
  if (document.getElementById(id)) return;
  const scope = 'body.appletv-agnative-topnav:root, body.appletv-agnative-topnav';
  const b = 'body.appletv-agnative-topnav.appletv-agnative-topnav.appletv-agnative-topnav.appletv-agnative-topnav';
  const rules = [
    [b, 'background-color:#101012!important;color:#f1f1f2!important;font-family:Inter,"Segoe UI",Arial,sans-serif!important;--graphite-gutter:clamp(18px,2.6vw,42px);--graphite-gap:clamp(10px,1.05vw,18px);--graphite-poster:clamp(100px,calc((100vw - 2 * var(--graphite-gutter) - 7 * var(--graphite-gap))/8),230px);--graphite-wide:clamp(160px,calc((100vw - 2 * var(--graphite-gutter) - 4 * var(--graphite-gap))/5),350px)'],
    [b+' .agnative-hero','height:36vh!important;min-height:220px!important;max-height:410px!important;margin:12px var(--graphite-gutter) 20px!important;border-radius:12px!important;box-shadow:none!important'],
    [b+' .agnative-hero__bg','width:100%!important;height:100%!important;min-height:100%!important;object-fit:cover!important;object-position:center 38%!important;border-radius:12px!important'],
    [b+' .agnative-hero::before','border-radius:12px!important;background:linear-gradient(90deg,rgba(0,0,0,.84),rgba(0,0,0,.5) 34%,transparent 76%),linear-gradient(0deg,rgba(0,0,0,.45),transparent 50%)!important'],
    [b+' .agnative-hero .agnative-hero__content','left:clamp(18px,2.8vw,44px)!important;max-width:46%!important;top:auto!important;bottom:clamp(22px,3vh,36px)!important;transform:none!important'],
    [b+' .agnative-hero__logo','max-height:clamp(40px,7vh,78px)!important;max-width:75%!important'],
    [b+' .agnative-hero__title','font-size:clamp(22px,2vw,36px)!important;font-weight:650!important'],
    [b+' .agnative-hero__overview','font-size:clamp(12px,1vw,16px)!important;line-height:1.45!important;margin-bottom:0!important;-webkit-line-clamp:2!important'],
    [b+' .agnative-hero__year','font-size:13px!important;font-weight:500!important'],
    [b+' .items-line--type-default','margin-bottom:12px!important;padding-bottom:4px!important'],
    [b+' .items-line--type-default .items-line__head','padding:0 var(--graphite-gutter) 0!important;margin-bottom:8px!important;min-height:24px!important'],
    [b+' .items-line__title','font-size:clamp(15px,1.25vw,21px)!important;font-weight:600!important;letter-spacing:-.02em!important'],
    [b+' .items-line__more.selector','font-size:12px!important;background:transparent!important;color:#b4b4ba!important;border:1px solid #37373c!important;border-radius:6px!important;padding:4px 9px!important'],
    [b+' .items-line--type-default .items-cards','padding:4px var(--graphite-gutter) 8px!important;gap:var(--graphite-gap)!important'],
    [b+' .items-line .card:not(.card--button-compact):not(.streaming-card--button-compact):not(.card--genre-compact)','width:var(--graphite-wide)!important;flex:0 0 var(--graphite-wide)!important'],
    [b+'[data-agnative-backdrop="off"] .items-line .card:not(.card--button-compact):not(.streaming-card--button-compact):not(.card--genre-compact)','width:var(--graphite-poster)!important;flex:0 0 var(--graphite-poster)!important'],
    [b+' .items-line .card .card__view','border-radius:10px!important;clip-path:inset(0 round 10px)!important;-webkit-clip-path:inset(0 round 10px)!important;box-shadow:none!important;transition:transform 150ms ease,box-shadow 150ms ease!important'],
    [b+' .items-line .card .card__view .card__img,'+b+' .items-line .card .card__view .card__image','border-radius:10px!important;clip-path:none!important;-webkit-clip-path:none!important'],
    [b+' .items-line .card .card__view::before','border-radius:0 0 10px 10px!important;height:42%!important;background:linear-gradient(0deg,rgba(0,0,0,.76),transparent)!important'],
    [b+' .items-line .card .card__view::after','display:none!important;content:none!important'],
    [b+' .items-line .card.focus .card__view,'+b+' .items-line .card.hover .card__view','transform:scale(1.025)!important;filter:none!important;box-shadow:0 0 0 2px #b6b6bc!important;outline:none!important'],
    [b+' .items-line .card .nfx-card-logo','display:none!important'],
    [b+' .items-line .card .nfx-card-rating','top:7px!important;right:7px!important;border-radius:6px!important;font-size:11px!important;font-weight:600!important;padding:4px 6px!important;background:rgba(15,15,18,.78)!important;border:1px solid rgba(255,255,255,.15)!important;color:#fff!important;box-shadow:none!important;backdrop-filter:none!important'],
    [b+' .items-line .card .nfx-card-overlay','padding:12px 9px 8px!important;border-radius:0 0 10px 10px!important;transform:none!important'],
    [b+' .items-line .card .nfx-card-overlay__meta','font-size:clamp(10px,.76vw,13px)!important;font-weight:400!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important'],
    [b+' .items-line .card .nfx-card-overlay__logo','max-height:2em!important'],
    [b+' .agnative-topnav-shell,'+b+' .agnative-topnav-rightdock,'+b+' .head__menu-icon','background:rgba(20,20,23,.92)!important;border:1px solid #36363b!important;border-radius:10px!important;box-shadow:none!important;backdrop-filter:none!important'],
    [b+' .agnative-topnav-shell__item.selector,'+b+' .agnative-topnav-clock','font-size:13px!important'],
    [b+' .agnative-topnav-shell__item.selector','border-radius:6px!important']
  ];
  const style = document.createElement('style');
  style.id = id;
  style.textContent = '@media (min-width: 760px) and (pointer: fine) {'+
    rules.map(function (r) { return r[0]+'{'+r[1]+'}'; }).join('\n')+
    '@media (max-width: 1100px) {'+b+'{--graphite-poster:clamp(100px,calc((100vw - 2 * var(--graphite-gutter) - 5 * var(--graphite-gap))/6),190px);--graphite-wide:clamp(150px,calc((100vw - 2 * var(--graphite-gutter) - 3 * var(--graphite-gap))/4),280px)}}'+
    '@media (prefers-reduced-motion: reduce) {'+b+' .items-line .card .card__view{transition:none!important}}'+
    '}';
  (document.head || document.documentElement).appendChild(style);
})();
