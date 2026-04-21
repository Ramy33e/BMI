

var hight = document.querySelector("#hight");
var weight = document.querySelector("#weight");
var check = document.querySelector("#check");
var Result = document.querySelector("#Result");


check.addEventListener("click", (e) => {
    e.preventDefault();

    var h = hight.value;
    var w = weight.value;

   
    if (!h.trim() || !w.trim()) {
        Result.innerHTML = "Please enter your height and weight";
        Result.style.display = "block";
        return;
    }

    h = parseFloat(h);
    w = parseFloat(w);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
        Result.innerHTML = "please enter number";
        Result.style.display = "block";
        return;
    }

    var bmi = w / Math.pow(h / 100, 2);

    Result.style.display = "block";

    if (bmi < 18) {
        Result.innerHTML = `Thinness (BMI IS : ${bmi.toFixed(1)})`;
        Result.style.backgroundColor = "rgba(255, 193, 7, 0.3)";
    }
    else if (bmi <= 24.9) {
        Result.innerHTML = `Perfect weight (BMI IS : ${bmi.toFixed(1)})`;
        Result.style.backgroundColor = "rgba(40, 167, 69, 0.3)";
    }
    else if (bmi <= 29.9) {
        Result.innerHTML = `Overweight (BMI IS : ${bmi.toFixed(1)})`;
        Result.style.backgroundColor = "rgba(255, 193, 7, 0.5)";
    }
    else if (bmi <= 34.9) {
        Result.innerHTML = `Obesity Class I (BMI IS : ${bmi.toFixed(1)})`;
        Result.style.backgroundColor = "rgba(255, 99, 71, 0.4)";
    }
    else if (bmi <= 39.9) {
        Result.innerHTML = `Obesity Class II (BMI IS : ${bmi.toFixed(1)})`;
        Result.style.backgroundColor = "rgba(220, 53, 69, 0.5)";
    }
    else {
        Result.innerHTML = `Extreme Obesity (BMI IS : ${bmi.toFixed(1)})`;
        Result.style.backgroundColor = "rgba(139, 0, 0, 0.28)";
    }
});














