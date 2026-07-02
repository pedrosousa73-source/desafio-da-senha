const senha = '123456';
let tentativas = 3;

do {
    let confirmaSenha = prompt("informe sua senha: ");

    if (confirmaSenha === senha) {
        console.log("acesso permitido!!!");
        break;
    } else {
        tentativas--;
        console.log(`senha incorreta. restam ${tentativas} tentativa(s).`);
    }

} while (tentativas > 0); 