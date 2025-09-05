// Criamos um array inicial chamado "usuarios" que já começa com quatro nomes
const usuarios = ['Matheus', 'Marcos', 'Lucas', 'João'];

// Função para retornar todos os usuários do array
// Sempre que for chamada, ela devolve a lista atual de usuários
function retornarUsuarios() {
    return usuarios;
}

// Função para adicionar um novo usuário ao array
// Recebe como parâmetro o nome do usuário e usa o método push()
// O método push adiciona o valor passado no final do array
function adicionarNovoUsuario(nome) {
    usuarios.push(nome);
}

// Exportamos as funções para que possam ser usadas em outros arquivos
// Assim, quando outro arquivo fizer "require" deste módulo,
// terá acesso às funções retornarUsuarios e adicionarNovoUsuario
module.exports = { 
    retornarUsuarios,
    adicionarNovoUsuario
};
