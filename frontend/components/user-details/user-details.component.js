angular.module('zaposleniApp').component('userDetails', {
  templateUrl: 'components/user-details/user-details.template.html',
  bindings: {
    user: '<',
    onClose: '&',
    onDelete: '&'
  },
  controller: function () {
    var vm = this;

    vm.showDeleteConfirm = false;

    vm.openDeleteConfirm = function () {
      vm.showDeleteConfirm = true;
    };

    vm.cancelDelete = function () {
      vm.showDeleteConfirm = false;
    };

    vm.confirmDelete = function () {
      vm.showDeleteConfirm = false;
      vm.onDelete({ user: vm.user });
    };
  }
});
