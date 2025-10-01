const UsuarioService = require('./usuario-service');

describe('UsuarioService', () => {

    let service;

    beforeEach(() => {
        service = new UsuarioService();
    });

    test('Se aceita login que inicia com letra e tamanho 6', () => {
        let login = 'abcdef';
        expect(service.adicionar(login)).toBe(true);
        expect(service.tem(login)).toBe(true);
    });

    test('Se rejeita login com tamanho menor que 6', () => {
        let login = 'abcde';
        expect(service.adicionar(login)).toBe(false);
        expect(service.tem(login)).toBe(false);
    });

    test('Se rejeita login que não inicia com letra', () => {
        let login = '1bcdef';
        expect(service.adicionar(login)).toBe(false);
        expect(service.tem(login)).toBe(false);
    });

    /*
    test('Se rejeita login com tamanho menor que 6 e que não inicia com letra', () => {
        let login = '1bcde';
        expect(service.adicionar(login)).toBe(false);
        expect(service.tem(login)).toBe(false);
    });
    */

});
