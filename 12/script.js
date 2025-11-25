var app = angular.module("expApp", []);

app.controller("expCtrl", function ($scope) {
    $scope.student = { name: "Akash", age: 20 };

    $scope.subjects = ["Math", "Science", "English"];

    $scope.marks = { obtained: 85, total: 100 };
});