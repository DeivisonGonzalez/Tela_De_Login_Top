function login() {
    let gmail = document.getElementById("email").value;
    let password = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if  (gmail =="ermesonbemdevida@gmail.com" && password =="voluntariodoios") {
        mensagem.innerHTML = "Sucessinho, gafanhoto!";
        mensagem.style.color = "green";
        window.location.href = "./sucesso.html";

    } else {
        mensagem.innerHTML = "O e-mail ou a senha está errado, olhe atentamente para o que você está digitando, seu boboca.";
        mensagem.style.color = "red";
    }

}