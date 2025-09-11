// Importamos as funções que queremos testar do arquivo "gerenciarUsuarios.js"
// retornarUsuarios -> devolve a lista atual de usuários
// adicionarNovoUsuario -> adiciona um novo usuário na lista
const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');

// Importamos a função "expect" da biblioteca Chai
// Ela será usada para fazer as verificações (asserções) nos testes
const { expect } = require('chai');

// Criamos um grupo de testes com describe()
// Esse bloco ajuda a organizar os testes e dá um título para eles
describe('Testar as funções de Gestão de Usuários', function() {

    // Definimos um teste individual com it()
    // Aqui vamos validar se conseguimos adicionar um novo usuário na lista
    it('Validar que posso adicionar um novo nome de usuário na lista', function() {

        // 1. Chamamos a função adicionarNovoUsuario passando um objeto
        // Esse objeto representa um usuário com nome e email
        adicionarNovoUsuario({ 
            nome: 'Dennys',
            email: 'dennys@email.com'
        });

        // 2. Recuperamos a lista de usuários atualizada após a inserção
        const listaDeUsuarios = retornarUsuarios();

        // 3. Validamos se o último usuário da lista possui o nome "Dennys"
        // .at(-1) -> acessa o último item do array
        // .to.equal() -> verifica se o valor esperado é igual ao valor obtido
        expect(listaDeUsuarios.at(-1).nome).to.equal('Dennys');
    });
});
