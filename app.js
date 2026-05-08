// Seleccionamos los inputs de Celsius, Fahrenheit y Kelvin 

let celsiusInput = document.querySelector('#celsius > input');
let fahrenheitInput = document.querySelector('#fahrenheit > input');
let kelvinInput = document.querySelector('#kelvin > input');

let btn = document.querySelector('.button button');

function roundNumber(number){
    return Math.round(number*100)/100;
}

 // Conversión de Celsius a Fahrenheit y Kelvin

celsiusInput.addEventListener('input', function(){
    let cTemp = parseFloat(celsiusInput.value);

    if (isNaN(cTemp)) {
        alert("Error: ingresa un número válido en Celsius.");
        celsiusInput.value = "";
        return;
    }

    let fTemp = (cTemp*(9/5)) + 32;
    let kTemp = cTemp + 273.15;

    fahrenheitInput.value = roundNumber(fTemp);
    kelvinInput.value = roundNumber(kTemp);
});

 // Conversión de Fahrenheit a Celsius y Kelvin
fahrenheitInput.addEventListener('input', function(){
    let fTemp = parseFloat(fahrenheitInput.value);

    if (isNaN(fTemp)) {
        alert("Error: ingresa un número válido en Fahrenheit.");
        fahrenheitInput.value = "";
        return;
    }

    let cTemp = (fTemp - 32) * (5/9);
    let kTemp = cTemp + 273.15;

    celsiusInput.value = roundNumber(cTemp);
    kelvinInput.value = roundNumber(kTemp);
});

// Conversión de Kelvin a Celsius y Fahrenheit
kelvinInput.addEventListener('input', function(){
    let kTemp = parseFloat(kelvinInput.value);

    if (isNaN(kTemp)) {
        alert("Error: ingresa un número válido en Kelvin.");
        kelvinInput.value = "";
        return;
    }

    let cTemp = kTemp - 273.15;
    let fTemp = (cTemp * 9/5) + 32;

    celsiusInput.value = roundNumber(cTemp);
    fahrenheitInput.value = roundNumber(fTemp);
});

/* Botón para limpiar datos */
btn.addEventListener('click', ()=>{
    celsiusInput.value = "";
    fahrenheitInput.value = "";
    kelvinInput.value = "";
});