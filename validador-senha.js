// EXERCÍCIO 5: VALIDADOR DE SENHA (BÔNUS)

// Sua solução aqui:




// Testes:
console.log("\n=== EXERCÍCIO 5 (BÔNUS) ===");
console.log(validarSenha("Abc12345"));   // Esperado: true
console.log(validarSenha("abc12345"));   // Esperado: false
console.log(validarSenha("ABC12345"));   // Esperado: false
console.log(validarSenha("AbcDefgh"));   // Esperado: false
console.log(validarSenha("Abc123"));     // Esperado: false
function validarSenha(senha) {
    if (senha.length < 8) {
        return false;
    }
    let hasUpper = false;
    let hasLower = false;
    let hasDigit = false;
    for (let char of senha) {
        if (char >= 'A' && char <= 'Z') {
            hasUpper = true;
        } else if (char >= 'a' && char <= 'z') {
            hasLower = true;
        } else if (char >= '0' && char <= '9') {
            hasDigit = true;
        }
        if (hasUpper && hasLower && hasDigit) {
            return true;
        }
    }
    return false;
}