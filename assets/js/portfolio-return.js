(function () {
  var portfolio = new URLSearchParams(window.location.search).get('portfolio');
  var backButton = document.querySelector('.back-button');

  if (!portfolio || portfolio.charAt(0) !== '/' || !backButton) {
    return;
  }

  var destination;
  try {
    destination = new URL(portfolio, window.location.origin);
  } catch (error) {
    return;
  }

  if (destination.origin === window.location.origin) {
    destination.hash = 'work';
    backButton.href = destination.href;
    backButton.textContent = 'Back';
  }
})();
