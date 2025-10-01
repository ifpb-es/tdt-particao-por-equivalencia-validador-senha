class UsuarioService {

    constructor() {
        this.logins = new Set();
    }

    adicionar(login) {
        if (this._ehValido(login)) {
            this.logins.add(login);
            return true;
        }
        return false;
    }

    tem(login) {
        return this.logins.has(login);
    }

    _ehValido(login) {
        // 1ª Regra: Pelo menos 6 caracteres
        if (!this._temTamanhoMinimo(login, 6)) return false;

        // 2ª Regra: Iniciar com letras
        if (!this._iniciaComLetra(login)) return false;
        return true;
    }

    _temTamanhoMinimo(palavra, tamMínimo) {
        return palavra.length >= tamMínimo;
    }

    _iniciaComLetra(palavra) {
        let letraInicial = palavra[0];
        return RegExp(/^\p{L}/, 'u').test(letraInicial);
    }

}

module.exports = UsuarioService;
