var app = angular.module("studentApp", []);

app.controller("studentCtrl", function ($scope) {
    $scope.students = [
        { name: "Rahul", roll: 1, subjects: ["Math", "Science", "English"] },
        { name: "Priya", roll: 2, subjects: ["Biology", "Chemistry"] },
        { name: "Amit", roll: 3, subjects: ["History", "Geography", "Civics"] }
    ];
});