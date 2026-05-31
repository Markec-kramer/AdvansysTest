angular.module('zaposleniApp').factory('ZaposleniFactory', ['$http', function ($http) {
  var API_BASE = 'http://localhost:3000/api/users';

  return {
    getUsers: function () {
      return $http.get(API_BASE);
    },
    getUserById: function (id) {
      return $http.get(API_BASE + '/' + id);
    },
    addUser: function (user) {
      return $http.post(API_BASE, user);
    },
    deleteUser: function (id) {
      return $http.delete(API_BASE + '/' + id);
    }
  };
}]);
