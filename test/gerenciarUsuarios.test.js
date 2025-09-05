// Importamos as funções que queremos testar do arquivo gerenciarUsuarios.js
// retornarUsuarios -> devolve a lista completa de usuários
// adicionarNovoUsuario -> adiciona um novo usuário na lista
const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');

// Importamos a biblioteca de asserções "chai"
// Ela fornece funções como "expect" para validar resultados nos testes
const { expect } = require('chai');

// Criamos um grupo de testes com describe()
// Serve para organizar e dar contexto ao conjunto de testes
describe('Testar as funções de Gestão de Usuários', function() {

    // Criamos um teste individual com it()
    // Esse teste valida se conseguimos adicionar um novo usuário corretamente
    it('Validar que posso adiconar um novo nome de usuário na lista', function() {
        // 1. Adicionar um novo usuário na lista de usuários
        adicionarNovoUsuario('Dennys');

        // 2. Recuperar a lista de usuários atualizada
        const listaDeUsuarios = retornarUsuarios();

        // 3. Verificar se o último usuário da lista é o mesmo que adicionamos
        // "at(-1)" pega o último elemento do array
        // "expect(...).to.equal(...)" valida se os valores são iguais
        expect(listaDeUsuarios.at(-1)).to.equal('Dennys');
    });
});
