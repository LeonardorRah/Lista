import { Cliente, ClienteLista } from './classes.js';
import { validarCampos, fetchClientes } from './utils.js';

const clienteLista = new ClienteLista();
const API_URL = "https://crudcrud.com/api/2688fa6773dc4f2ea0e028c04c874f0e/cliente";

// Tornando funções globais para serem acessíveis pelo HTML
window.remove = remove;
window.update = update;

document.getElementById("list").addEventListener("click", async function() {
    try {
        const listaDeClientes = await fetchClientes(API_URL);
        clienteLista.clientes = listaDeClientes;
        clienteLista.atualizarUI();
    } catch (error) {
        console.error("Erro ao carregar clientes:", error);
    }
});

document.getElementById("add").addEventListener("click", async () => {
    const nome = document.getElementById("cliente").value;
    const email = document.getElementById("email").value;
    
    const mensagemErro = validarCampos(nome, email);
    if (mensagemErro) {
        alert(mensagemErro);
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome: nome.trim(), email: email.trim() })
        });
        
        const novoCliente = await response.json();
        clienteLista.adicionarCliente(new Cliente(novoCliente.nome, novoCliente.email, novoCliente._id));
        
        document.getElementById("cliente").value = '';
        document.getElementById("email").value = '';
        alert("Cliente adicionado com sucesso!");
    } catch (error) {
        console.error("Erro ao adicionar cliente:", error);
    }
});

async function remove(clienteId) {
    try {
        await fetch(`${API_URL}/${clienteId}`, { method: "DELETE" });
        clienteLista.removerCliente(clienteId);
    } catch (error) {
        console.error("Falha ao deletar cliente:", error);
        alert("Erro ao remover cliente");
    }
}

async function update(clienteId) {
    const novoNome = prompt("Digite o novo nome do cliente:");
    const novoEmail = prompt("Digite o novo email do cliente:");
    
    const mensagemErro = validarCampos(novoNome, novoEmail);
    if (mensagemErro) {
        alert(mensagemErro);
        return;
    }

    try {
        await fetch(`${API_URL}/${clienteId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome: novoNome.trim(), email: novoEmail.trim() })
        });
        
        clienteLista.atualizarCliente(clienteId, novoNome.trim(), novoEmail.trim());
    } catch (error) {
        console.error("Falha ao atualizar cliente:", error);
        alert("Erro ao atualizar cliente");
    }
}