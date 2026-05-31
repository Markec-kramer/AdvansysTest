angular.module('zaposleniApp').controller('ZaposleniController', ['ZaposleniFactory', function (ZaposleniFactory) {
  var vm = this;

  vm.users = [];
  vm.selectedUser = null;
  vm.showAddForm = false;

  ZaposleniFactory.getUsers().then(function (response) {
    vm.users = response.data;
  }).catch(function (error) {
    console.error('Failed to load users:', error);
  });

  vm.selectUser = function (user) {
    vm.selectedUser = user;
  };

  vm.closeDetails = function () {
    vm.selectedUser = null;
  };

  vm.deleteUser = function (user) {
    ZaposleniFactory.deleteUser(user._id).then(function () {
      var index = vm.users.indexOf(user);
      if (index > -1) vm.users.splice(index, 1);
      vm.selectedUser = null;
    }).catch(function (error) {
      console.error('Failed to delete user:', error);
    });
  };

  vm.openAddForm = function () {
    vm.showAddForm = true;
  };

  vm.closeAddForm = function () {
    vm.showAddForm = false;
  };

  vm.addUser = function (zaposleni) {
    ZaposleniFactory.addUser(zaposleni).then(function (response) {
      vm.users.push(response.data);
      vm.showAddForm = false;
    }).catch(function (error) {
      console.error('Failed to add user:', error);
    });
  };

  vm.onLongPress = function (user) {
    console.log('Long press detected on user:', user.name, '| id:', user._id);
  };
}]);
