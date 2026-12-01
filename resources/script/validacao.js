
export class Validacao {
    constructor(usuario = {}) {
        this.nome = usuario.nome;
        this.email = usuario.email;
        this.senha = usuario.senha;
    }

    validar() {
        if (
            !this.nome || this.nome.trim() === "" ||
            !this.email || this.email.trim() === "" ||
            !this.senha || this.senha.trim() === ""
        ) {
            throw new Error("Campo em branco!");
        }

        else if (!this.email.includes("@") || !this.email.includes(".")) {
            throw new Error("Email inválido!");
        }

        else if (this.senha.length > 8) {
            throw new Error("Senha muito longa! não passe de 8 caracteres.");
        }

        return true;
    }
}
