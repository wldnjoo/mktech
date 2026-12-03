/* 정적 복제본에서는 원본 서버로 입력 정보를 보내지 않습니다. */
window.localMapFallback = function () {
  document.querySelectorAll('.root_daum_roughmap').forEach(function (map) {
    map.classList.add('local-map-fallback');
    var link = document.createElement('a');
    link.href =
      'https://map.kakao.com/link/search/' +
      encodeURIComponent('부산광역시 강서구 공항로1347번길 88-20');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '카카오맵에서 위치 보기';
    map.replaceChildren(link);
  });
};
document.addEventListener(
  'submit',
  function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    alert('정적 미리보기입니다. 문의·검색·댓글은 서버로 전송되지 않습니다.');
  },
  true,
);
document.querySelectorAll('form').forEach(function (form) {
  form.action = '#';
});
