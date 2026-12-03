/* 원본 카카오 지도 설정. 비동기 로딩에서 document.write를 사용하지 않는다. */
window.initializeLocationMap = async function () {
  const version = '2851f17d_1789535060426';
  const scriptURL =
    'https://t1.kakaocdn.net/kakaomapweb/roughmap/place/prod/' + version + '/roughmapLander.js';

  try {
    window.daum = window.daum || {};
    window.daum.roughmap = window.daum.roughmap || {
      phase: 'prod',
      cdn: version,
      URL_KEY_DATA_LOAD_PRE: 'https://t1.kakaocdn.net/roughmap/',
      url_protocal: 'https:',
      url_cdn_domain: '//t1.kakaocdn.net',
    };

    if (typeof window.daum.roughmap.Lander !== 'function') {
      await new Promise(function (resolve, reject) {
        const script = document.createElement('script');
        const timeout = setTimeout(function () {
          script.remove();
          reject(new Error('지도 로딩 시간 초과'));
        }, 8000);
        script.src = scriptURL;
        script.onload = function () {
          clearTimeout(timeout);
          resolve();
        };
        script.onerror = function () {
          clearTimeout(timeout);
          reject(new Error('지도 서비스에 연결할 수 없습니다.'));
        };
        document.head.appendChild(script);
      });
    }

    new window.daum.roughmap.Lander({
      timestamp: '1778218152315',
      key: '2oufzwdp5jtd',
    }).render();
  } catch (error) {
    window.localMapFallback();
  }
};
