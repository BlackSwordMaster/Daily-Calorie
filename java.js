let BMR = null;

function calBMR(){
    var weight = parseFloat(document.getElementById("weight").value);
    var height = parseFloat(document.getElementById("height").value);
    var age = parseFloat(document.getElementById("age").value);
    var gender = document.getElementById("gender").value;

    var BMRresault = document.getElementById("BMR");

    if(gender === "male"){
        //BMR = 88.362 + (13.397 x weight in kilograms) + (4.799 x height in centimeters) - (5.677 x age in years)
        BMR = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
    } else if(gender === "female"){
        //BMR = 447.593 + (9.247 x weight in kilograms) + (3.098 x height in centimeters) - (4.330 x age in years) 
        BMR = 447.593 + 9.247 * weight + 3.098 * height - 4.330 * age;
    } else{
        BMRresault.textContent = "Please select a valid gender.";
        return;
    }
    
    BMRresault.textContent = "BMR = " + BMR;
}

function calTDEE(){

    var activity = parseFloat(document.getElementById("activity").value);
    var TDEEresault = document.getElementById("TDEE");

    if(BMR === null){
        TDEEresault.textContent = "Please calculate BMR first.";
        return;
    }

    let TDEE = BMR * activity;
    TDEEresault.textContent = "TDEE = " + TDEE;

}

