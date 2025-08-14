export class Cliente {
    constructor(nome, email, id) {
        this._id = id;
        this.nome = nome;
        this.email = email;
    }
}

export class ClienteLista {
    constructor() {
        this.clientes = [];
        this.listaElement = document.getElementById("listaClientes");
    }

    adicionarCliente(cliente) {
        this.clientes.push(cliente);
        this.atualizarUI();
    }

    removerCliente(id) {
        this.clientes = this.clientes.filter(cliente => cliente._id !== id);
        this.atualizarUI();
    }

    atualizarCliente(id, novoNome, novoEmail) {
        const cliente = this.clientes.find(cliente => cliente._id === id);
        if (cliente) {
            cliente.nome = novoNome;
            cliente.email = novoEmail;
            this.atualizarUI();
        }
    }

    atualizarUI() {
        this.listaElement.innerHTML = '';
        this.clientes.map(cliente => this.criarItemLista(cliente))
                     .forEach(item => this.listaElement.appendChild(item));
    }

    criarItemLista(cliente) {
        const item = document.createElement("li");
        item.setAttribute("data-id", cliente._id);
        item.innerHTML = `
            Nome:${cliente.nome} - Email:${cliente.email}
            <button class="ali" onclick="update('${cliente._id}')">Atualizar</button>
            <button class="ale" onclick="remove('${cliente._id}')">X</button>
        `;
        return item;
    }
}