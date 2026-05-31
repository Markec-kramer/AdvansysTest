angular.module('zaposleniApp').component('addZaposleni', {
  templateUrl: 'components/add-zaposleni/add-zaposleni.template.html',
  bindings: {
    onClose: '&',
    onSave: '&'
  },
  controller: function () {
    var vm = this;

    vm.data = { name: '', username: '', email: '', phone: '', website: '' };

    vm.submit = function (form) {
      if (form.$invalid) return;
      vm.onSave({ zaposleni: angular.copy(vm.data) });
    };
  }
});
