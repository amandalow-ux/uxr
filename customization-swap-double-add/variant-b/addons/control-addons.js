(function () {
  function fit() {
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var scale = mobile ? Math.min(innerWidth / 393, innerHeight / 852) : Math.min(1, (innerWidth - 32) / 421, (innerHeight - 32) / 880);
    document.documentElement.style.setProperty('--device-scale', Math.max(.1, scale));
  }
  window.addEventListener('resize', fit);
  document.addEventListener('DOMContentLoaded', function () {
    fit();
    document.querySelector('#page-market .back-btn').addEventListener('click', function () { window.location.href = '../index.html'; });
    document.querySelector('#market-bottom-bar .review-order-btn').addEventListener('click', function () { window.location.href = '../index.html?cart=addons'; });
  });
  fit();
})();
