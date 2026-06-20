var app = angular.module('mentorHubApp', ['ngRoute']);

app.config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider){
    $locationProvider.hashPrefix('');

    $routeProvider
        .when('/', { templateUrl: 'views/home.html' })
        .when('/about', { templateUrl: 'views/about.html' })
        .when('/courses', { templateUrl: 'views/courses.html' })
        .when('/contact', { templateUrl: 'views/contact.html' })
        .otherwise({ redirectTo: '/home' });
}]);

app.controller('NavController', ['$location', function($location){
    this.isActive = function(path){
        return $location.path() === path;
    };
}]);

app.controller('CourseController', ['$http', function($http){
    var vm = this;
    vm.searchText = '';
    vm.courses = [];
    vm.loading = true;
    vm.error = null;

    $http.get('data/courses.json')
        .then(function(response){
            vm.courses = response.data;
            vm.loading = false;
        })
        .catch(function(){
            vm.error = 'Unable to load courses right now. Please refresh or try again later.';
            vm.loading = false;
        });
}]);

app.controller('HomeController', ['$interval', '$scope', function($interval, $scope){
    var vm = this;
    vm.messages = [
        'Build skills with practical, hands-on training.',
        'Explore courses for web, data, cloud, and marketing.',
        'Start your learning journey with expert mentoring.'
    ];
    vm.currentIndex = 0;
    vm.currentMessage = vm.messages[vm.currentIndex];

    var messageInterval = $interval(function(){
        vm.currentIndex = (vm.currentIndex + 1) % vm.messages.length;
        vm.currentMessage = vm.messages[vm.currentIndex];
    }, 3000);

    $scope.$on('$destroy', function(){
        $interval.cancel(messageInterval);
    });
}]);

app.controller('ContactController', ['$timeout', '$http', function($timeout, $http){
    var vm = this;
    vm.form = { name: '', email: '', message: '' };
    vm.submitted = false;
    vm.successMessage = '';
    vm.errorMessage = '';
    vm.submitting = false;

    vm.sendMessage = function(){
        if (vm.submitting) {
            return;
        }

        vm.submitting = true;
        vm.errorMessage = '';

        $http.post('https://jsonplaceholder.typicode.com/posts', vm.form)
            .then(function(response){
                vm.submitted = true;
                vm.successMessage = 'Thanks ' + (vm.form.name || 'there') + ', your message has been received.';
                vm.form = { name: '', email: '', message: '' };
                vm.submitting = false;

                $timeout(function(){
                    vm.submitted = false;
                    vm.successMessage = '';
                }, 5000);
            })
            .catch(function(){
                vm.errorMessage = 'Unable to send your message right now. Please try again later.';
                vm.submitting = false;
            });
    };
}]);