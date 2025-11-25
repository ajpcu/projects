var app = angular.module("welcomeApp", []);

app.controller("welcomeCtrl", function ($scope) {
    $scope.message = "Welcome to AngularJS!";
});