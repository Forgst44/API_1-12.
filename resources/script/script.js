async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)

        });
        return RESPONSE
}

let form = document.querySelector("form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form);
    let sendData = {
        id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha"),
    }
    if(await create(sendData)){
        console.log("Dados enviados com sucesso")
    }
})