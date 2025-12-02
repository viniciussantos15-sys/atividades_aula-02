// EXERCÍCIO 1: CALCULADORA SIMPLES

// Sua solução aqui:




// Testes:
console.log("=== EXERCÍCIO 1 ===");
console.log(somar(5, 3));           // Esperado: 8
console.log(subtrair(10, 4));       // Esperado: 6
console.log(multiplicar(3, 7));     // Esperado: 21
console.log(dividir(15, 3));        // Esperado: 5
console.log(dividir(10, 0));        // Esperado: "Erro: divisão por zero"

function somar(a, b) {
    return a + b;
}  
function subtrair(a, b) {
    return a - b;
}
function multiplicar(a, b) {
    return a * b;
}
function dividir(a, b) {
    if (b === 0) {
        return "Erro: divisão por zero";
}
    return a / b;
}
