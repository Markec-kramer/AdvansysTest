angular.module('zaposleniApp').component('modalPopup', {
  templateUrl: 'components/modal/modal.template.html',
  transclude: true,
  bindings: {
    title: '@',
    onClose: '&'
  },
  controller: function () {}
});
