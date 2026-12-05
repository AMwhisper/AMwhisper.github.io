'use strict';

/*
 * Adds site-wide assets to every generated HTML page without modifying the
 * Landscape theme package:
 *   - an inline script that applies the saved light/dark choice before first paint
 *   - /css/site.css (site-wide overrides)
 *   - a light/dark toggle button in the header
 *   - /js/theme-toggle.js (toggle behavior)
 */

const THEME_INIT = '<script>try{var t=localStorage.getItem("theme");'
  + 'if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>';

const TOGGLE_BUTTON = '<button type="button" class="nav-icon theme-toggle" aria-label="Toggle dark mode" title="Toggle dark mode">'
  + '<span class="fa fa-moon-o" aria-hidden="true"></span><span class="fa fa-sun-o" aria-hidden="true"></span></button>';

hexo.extend.filter.register('after_render:html', function injectSiteAssets(html) {
  if (html.includes('/css/site.css')) {
    return html;
  }

  return html
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  ' + THEME_INIT)
    .replace('</head>', '  <link rel="stylesheet" href="/css/site.css">\n</head>')
    .replace('<nav id="sub-nav">', '<nav id="sub-nav">\n        ' + TOGGLE_BUTTON)
    .replace('</body>', '<script src="/js/theme-toggle.js" defer></script>\n</body>');
});
