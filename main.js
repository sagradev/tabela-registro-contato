const form = document.getElementById('formulario-contatos');
const tabela = document.getElementById('tabela-contatos').querySelector('tbody');

// Carrega contatos ao iniciar
let contatos = JSON.parse(localStorage.getItem('contatos')) || [];
contatos.forEach(contato => {
    adicionarLinha(contato.nome, contato.telefone);
});

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();

    if (nome && telefone) {
        // Adiciona ao array e ao localStorage
        contatos.push({ nome, telefone });
        localStorage.setItem('contatos', JSON.stringify(contatos));

        // Adiciona à tabela
        adicionarLinha(nome, telefone);
        form.reset();
    }
});

function adicionarLinha(nome, telefone) {
    const novaLinha = document.createElement('tr');
    novaLinha.innerHTML = `
        <td>${nome}</td>
        <td>${telefone}</td>
    `;
    tabela.appendChild(novaLinha);
}