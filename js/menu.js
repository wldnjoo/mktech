$(function () {
  var hide_menu = false;
  var mouse_event = false;
  var oldX = 0;
  var oldY = 0;

  $(document).mousemove(function (e) {
    if (oldX == 0) {
      oldX = e.pageX;
      oldY = e.pageY;
    }

    if (oldX != e.pageX || oldY != e.pageY) {
      mouse_event = true;
    }
  });

  // 주메뉴
  var $gnb = $('.gnb_1dli > a');
  $gnb.mouseover(function () {
    if (mouse_event) {
      $('.gnb_1dli').removeClass('gnb_1dli_over');
      $(this).parent().addClass('gnb_1dli_over');
      hide_menu = false;
    }
  });

  $gnb.mouseout(function () {
    hide_menu = true;
  });

  $('.gnb_2dli').mouseover(function () {
    hide_menu = false;
  });

  $('.gnb_2dli').mouseout(function () {
    hide_menu = true;
  });

  $gnb.focusin(function () {
    $('.gnb_1dli').removeClass('gnb_1dli_over');
    $(this).parent().addClass('gnb_1dli_over');
    hide_menu = false;
  });

  $gnb.focusout(function () {
    hide_menu = true;
  });

  $('.gnb_2da').focusin(function () {
    $('.gnb_1dli').removeClass('gnb_1dli_over');
    $(this).closest('.gnb_1dli').addClass('gnb_1dli_over');
    hide_menu = false;
  });

  $('.gnb_2da').focusout(function () {
    hide_menu = true;
  });

  $('#gnb_1dul>li').bind('mouseleave', function () {
    submenu_hide();
  });

  $(document).bind('click focusin', function () {
    if (hide_menu) {
      submenu_hide();
    }
  });
});

function submenu_hide() {
  $('.gnb_1dli').removeClass('gnb_1dli_over');
}

$(function () {
  /* 모바일메뉴 */
  $('.total_m li.has-sub>button').on('click', function () {
    var element = $(this).parent('li');
    if (element.hasClass('open')) {
      element.removeClass('open');
      element.children('ul').slideUp('fast');
    } else {
      element.addClass('open');
      element.children('ul').slideDown('fast');
      element.siblings('li').children('ul').slideUp('fast');
      element.siblings('li').removeClass('open');
    }
    return false;
  });

  //모바일 좌측에서 우측으로 이동
  $('.btnMenu').click(function () {
    $('.fix_bg').show();
    $('#total_m_lay').stop().animate({ right: '0' }, 200, 'easeOutExpo');
    $('#wrapper').addClass('wra_box');
    $('#total_m_lay')
      .after('<button type="button" class="btnMenuClose" aria-label="메뉴 닫기"></button>')
      .show();
    $('.fix_bg, .btnMenuClose').click(function () {
      $('.btnMenuClose').remove();
      $('#total_m_lay').stop().animate({ right: '-100%' }, 100, 'easeOutExpo');
      $('#wrapper').removeClass('wra_box');
      $('.fix_bg').hide();
      return false;
    });
    return false;
  });
});
