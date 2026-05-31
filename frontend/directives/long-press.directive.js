angular.module('zaposleniApp').directive('onLongPress', ['$timeout', function ($timeout) {
  var LONG_PRESS_DURATION = 600;

  return {
    restrict: 'A',
    link: function (scope, element, attrs) {
      var pressTimer = null;

      function startPress() {
        pressTimer = $timeout(function () {
          scope.$eval(attrs.onLongPress);
        }, LONG_PRESS_DURATION);
      }

      function cancelPress() {
        if (pressTimer) {
          $timeout.cancel(pressTimer);
          pressTimer = null;
        }
      }

      element.on('mousedown touchstart', startPress);
      element.on('mouseup mouseleave touchend touchcancel', cancelPress);

      scope.$on('$destroy', function () {
        cancelPress();
        element.off('mousedown touchstart mouseup mouseleave touchend touchcancel');
      });
    }
  };
}]);
