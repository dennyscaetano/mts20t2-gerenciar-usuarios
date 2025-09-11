// Criamos um array chamado "usuarios"
// Cada elemento do array é um objeto que representa um usuário
// Cada usuário tem duas propriedades: "nome" e "email"
const usuarios = [
    { 
        nome: 'Matheus',
        email: 'matheus@gospel.com'
    },
    { 
        nome: 'Marcos',
        email: 'marcos@gospel.com'
    },
    { 
        nome: 'Lucas',
        email: 'lucas@gospel.com'
    },
    { 
        nome: 'João',
        email: 'joao@gospel.com'
    }
];

// Função responsável por adicionar um novo usuário na lista
// Ela recebe como parâmetro um objeto no formato { nome: '...', email: '...' }
// e insere esse objeto no final do array "usuarios" usando o método push()
function adicionarNovoUsuario(usuario) {
    usuarios.push(usuario);
}

// Função responsável por retornar a lista atualizada de usuários
// Sempre que chamada, devolve o array completo "usuarios"
function retornarUsuarios() {
    return usuarios;
}

// Exportamos as funções para que possam ser usadas em outros arquivos
// Assim, outros arquivos podem importar e manipular a lista de usuários
module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}
