// ================= VARIABLES =================
function showVariable() {
    let name = "Angel";
    document.getElementById("variableOutput").innerText =
        "Hello, my name is " + name;
}

/*
VARIABLE NOTES:
- let creates a variable
- A variable stores data
- name is the variable name
- "Angel" is the value
*/


// ================= CONDITIONS =================
function checkAge() {
    let age = document.getElementById("ageInput").value;

    if (age >= 18) {
        document.getElementById("ageOutput").innerText =
            "You are an adult.";
    } else {
        document.getElementById("ageOutput").innerText =
            "You are under 18.";
    }
}

/*
CONDITION NOTES:
if (condition) {
    do this
} else {
    do something else
}
*/


// ================= LOOPS =================
function showNumbers() {
    let list = document.getElementById("loopOutput");
    list.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        let li = document.createElement("li");
        li.innerText = i;
        list.appendChild(li);
    }
}

/*
LOOP NOTES:
for (start; condition; increase) {
    code runs repeatedly
}
*/


// ================= FUNCTIONS =================
function multiplyNumbers() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    let result = multiply(n1, n2);

    document.getElementById("multiplyOutput").innerText =
        "Result: " + result;
}

function multiply(a, b) {
    return a * b;
}

/*
FUNCTION NOTES:
function name(parameters) {
    return something;
}
*/