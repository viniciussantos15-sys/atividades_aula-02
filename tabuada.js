// EXERCÍCIO 3: TABUADA

// Sua solução aqui:




// Testes:
console.log("\n=== EXERCÍCIO 3 ===");
exibirTabuada(7);
function exibirTabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}