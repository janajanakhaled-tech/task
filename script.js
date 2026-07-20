console.log("Start");
console.log("Middle");
console.log("End");

function secondFunction() {
    console.log("Second Function");
}

function firstFunction() {
    console.log("First Function");
    secondFunction();
    console.log("Back To First Function");
}

firstFunction();

function calculations() {
    let x = 10 + 5;
    console.log(x);

    let y = x * 2;
    console.log(y);
}

calculations();

function square(num) {
    return num * num;
}

function printSquare(num) {
    let result = square(num);
    console.log(result);
}

printSquare(5);

console.log("Hello");

setTimeout(function () {
    console.log("World");
}, 2000);

for (let i = 1; i <= 5; i++) {
    setTimeout(function () {
        console.log(i);
    }, i * 1000);
}

console.log("Loading...");

setTimeout(function () {
    console.log("Done");
}, 3000);

function delayedMessage(message) {
    setTimeout(function () {
        console.log(message);
    }, 2000);
}

delayedMessage("Welcome!");

console.log("A");

setTimeout(function () {
    console.log("B");
}, 0);

console.log("C");

console.log("Start");

setTimeout(function () {
    console.log("Async");
}, 0);

console.log("End");

console.log("Program Started");

setTimeout(function () {
    console.log("Task Finished");
}, 1000);

console.log("Program Ended");

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function afterGreeting() {
    console.log("Welcome!");
}

greet("Jana", afterGreeting);

function calculator(a, b, callback) {
    console.log(callback(a, b));
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

calculator(10, 5, add);
calculator(10, 5, subtract);
calculator(10, 5, multiply);

function loadData(callback) {
    console.log("Loading...");

    setTimeout(function () {
        console.log("Data Loaded");
        callback();
    }, 2000);
}

function finished() {
    console.log("Finished");
}

loadData(finished);

function login(username, callback) {
    console.log(username + " Logged In");
    callback();
}

function nextStep() {
    console.log("Go To Dashboard");
}

login("Jana", nextStep);