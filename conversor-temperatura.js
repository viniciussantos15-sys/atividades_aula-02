// EXERCÍCIO 6: CONVERSOR DE TEMPERATURA (BÔNUS)

// Sua solução aqui:




// Testes:
console.log("\n=== EXERCÍCIO 6 (BÔNUS) ===");
console.log(celsiusParaFahrenheit(0));      // Esperado: 32
console.log(celsiusParaFahrenheit(100));    // Esperado: 212
console.log(fahrenheitParaCelsius(32));     // Esperado: 0
console.log(fahrenheitParaCelsius(212));    // Esperado: 100
console.log(celsiusParaKelvin(0));          // Esperado: 273.15
console.log(celsiusParaKelvin(100));        // Esperado: 373.15

// Funções de conversão
function celsiusParaFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function fahrenheitParaCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

function celsiusParaKelvin(celsius) {
    return celsius + 273.15;
}