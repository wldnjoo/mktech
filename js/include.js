/* 각 HTML의 header·footer 연결 위치에 별도 인클루드 파일을 삽입한다. */
(function () {
  'use strict';

  const projectURL = new URL('../', document.currentScript.src);

  function resolvePath(value, fragmentURL) {
    if (!value || /^(?:#|data:|javascript:|mailto:|tel:)/i.test(value)) {
      return value;
    }
    return new URL(value, fragmentURL).href;
  }

  function resolvePaths(fragment, fragmentURL) {
    fragment.querySelectorAll('*').forEach(function (element) {
      ['href', 'src', 'poster', 'data-src', 'data-bg', 'background'].forEach(function (name) {
        if (element.hasAttribute(name)) {
          element.setAttribute(name, resolvePath(element.getAttribute(name), fragmentURL));
        }
      });

      if (element.hasAttribute('srcset')) {
        const sources = element
          .getAttribute('srcset')
          .split(',')
          .map(function (entry) {
            const parts = entry.trim().split(/\s+/);
            parts[0] = resolvePath(parts[0], fragmentURL);
            return parts.join(' ');
          });
        element.setAttribute('srcset', sources.join(', '));
      }

      if (element.hasAttribute('style')) {
        const style = element
          .getAttribute('style')
          .replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, function (_, quote, value) {
            return 'url("' + resolvePath(value, fragmentURL) + '")';
          });
        element.setAttribute('style', style);
      }
    });
  }

  async function loadInclude(placeholder) {
    const url = new URL(placeholder.dataset.include, document.baseURI);
    let source;

    if (url.protocol === 'file:') {
      const key = decodeURIComponent(url.pathname.slice(projectURL.pathname.length));
      source = window.siteIncludes && window.siteIncludes[key];
      if (!source) throw new Error('인클루드 캐시가 없습니다: ' + key);
    } else {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error('인클루드 요청 실패: ' + response.status + ' ' + url);
      source = await response.text();
    }

    const template = document.createElement('template');
    template.innerHTML = source;
    resolvePaths(template.content, url);

    const heading = template.content.querySelector('#hd_h1');
    if (heading) heading.textContent = document.title;

    placeholder.replaceWith(template.content);
  }

  window.includesReady = Promise.all(
    Array.from(document.querySelectorAll('[data-include]')).map(loadInclude),
  );
})();
