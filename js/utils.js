function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validarCampos(nome, email) {
    const erros = [];
    
    if (!nome.trim()) erros.push("Por favor, digite um nome para o cliente!");
    if (!email.trim()) erros.push("Por favor, digite um email válido para o cliente!");
    if (!validarEmail(email)) erros.push("Por favor, digite um email válido!");
    
    return erros.reduce((acc, erro) => acc + erro + "\n", "");
}

export async function fetchClientes(url) {
    try {
        const resposta = await fetch(url);
        return await resposta.json();
    } catch (error) {
        console.error("Erro na requisição:", error);
        throw error;
    }
}