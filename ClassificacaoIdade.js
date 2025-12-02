// EXERCÍCIO 2: CLASSIFICAÇÃO DE IDADE

// Sua solução aqui:




// Testes:
console.log("\n=== EXERCÍCIO 2 ===");
console.log(classificarIdade(-5));   // Esperado: "Idade inválida"
console.log(classificarIdade(8));    // Esperado: "Criança"
console.log(classificarIdade(15));   // Esperado: "Adolescente"
console.log(classificarIdade(30));   // Esperado: "Adulto"
console.log(classificarIdade(70));   // Esperado: "Idoso"

function classificarIdade(idade) {
    if (idade < 0) {
        return "Idade inválida";
    } else if (idade <= 12) {
        return "Criança";
    } else if (idade <= 19) {
        return "Adolescente";
    } else if (idade <= 64) {
        return "Adulto";
    } else {
        return "Idoso";
    }
}