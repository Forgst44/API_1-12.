
import { Validacao } from "./validacao.js";

async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!RESPONSE.ok) {
        throw new Error("Erro ao cadastrar!");
    }

    return RESPONSE;
}

let form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form);

    let sendData = {
        id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha")
    };

    try {
        let validacao = new Validacao(sendData);

        
        validacao.validar();

        
        await create(sendData);

        alert("Usuário cadastrado com sucesso!");

        form.reset();

    } catch (erro) {
        alert(erro.message);
    }
});
