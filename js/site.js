/* 공통 HTML 삽입을 완료한 뒤 원본 메뉴와 페이지 효과를 초기화한다. */
(function () {
  'use strict';

  const projectURL = new URL('../', document.currentScript.src);

  function loadScript(url) {
    return new Promise(function (resolve, reject) {
      const script = document.createElement('script');
      script.src = url;
      script.async = false;
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error('스크립트를 불러오지 못했습니다: ' + url));
      };
      document.head.appendChild(script);
    });
  }

  function initializeHeader() {
    const header = document.getElementById('hd');
    const isMainPage = document.body.id === 'index';
    function updateHeader() {
      header.classList.toggle('is-scrolled', isMainPage || window.scrollY > 0);
    }
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('pageshow', updateHeader);
  }

  function initializeBreadcrumb($) {
    $('.depth02').hide();

    $('.depth02_tit > a').on('click', function (event) {
      event.preventDefault();
      const submenu = $(this).siblings('.depth02');
      if (submenu.is(':visible')) {
        submenu.stop().fadeOut();
      } else {
        $('.depth02').not(submenu).stop().fadeOut();
        submenu.stop().fadeIn();
      }
    });

    $(document).on('click', function (event) {
      if (!$(event.target).closest('.depth02_tit, .depth02').length) {
        $('.depth02').stop().fadeOut();
      }
    });
  }

  async function initialize() {
    document.documentElement.classList.add('site-loading');
    await window.includesReady;
    initializeHeader();

    await loadScript(new URL('js/local-site.js', projectURL));
    await loadScript(new URL('js/jquery-1.8.3.min.js', projectURL));
    const $ = window.jQuery;

    // 공통 DOM과 모든 라이브러리를 준비할 때까지 원본 ready 콜백을 보류한다.
    $.holdReady(true);
    const scripts = ['menu.js', 'jquery.easing.1.3.js', 'main.js', 'swiper.js', 'aos.js'];

    try {
      for (const name of scripts) {
        await loadScript(new URL('js/' + name, projectURL));
      }

      if (document.getElementById('bo_v_atc')) {
        await loadScript(new URL('js/viewimageresize.js', projectURL));
      }

      $(function () {
        initializeBreadcrumb($);
        if (document.getElementById('bo_v_atc')) {
          $('#bo_v_atc').viewimageresize();
        }
      });
    } finally {
      $.holdReady(false);
    }

    // 첫 탭 표시 및 메뉴 초기화 이후 AOS가 최종 위치를 계산하도록 한다.
    await new Promise(requestAnimationFrame);
    window.AOS.init();
    document.documentElement.classList.remove('site-loading');
    document.documentElement.dataset.siteReady = 'true';
    document.dispatchEvent(new CustomEvent('site:ready'));

    if (document.querySelector('.root_daum_roughmap')) {
      await loadScript(new URL('js/location.js', projectURL));
      window.initializeLocationMap();
    }

    if (document.body.dataset.restricted === 'true') {
      window.alert('관리자만 확인 가능합니다.');
      window.location.replace(new URL('index.html', projectURL));
    }
  }

  window.siteReady = initialize().catch(function (error) {
    document.documentElement.classList.remove('site-loading');
    document.documentElement.dataset.siteError = 'true';
    console.error(error);
    const message = document.createElement('p');
    message.className = 'site-load-error';
    message.setAttribute('role', 'alert');
    message.textContent =
      '인클루드 파일을 불러오지 못했습니다. 로컬 서버와 파일 경로를 확인해주세요.';
    document.body.prepend(message);
  });
})();
