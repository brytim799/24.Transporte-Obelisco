export default class Cl_Cliente {
    constructor(nombre, tipo, dia, carnet) {
        this._nombre = nombre;
        this._tipo = tipo;
        this._dia = dia;
        this._carnet = carnet;
    }
    get nombre() {
        return this._nombre;
    }
    get tipo() {
        return this._tipo;
    }
    get dia() {
        return this._dia;
    }
    get carnet() {
        return this._carnet;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    set dia(dia) {
        this._dia = dia;
    }
    set carnet(carnet) {
        this._carnet = carnet;
    }
    montoPagar() {
        if (this._tipo == 1)
            return 1000;
        else
            return 500;
    }
    montoDefinitivo() {
        if (this._dia == 5 || this._dia == 6 || this._dia == 7)
            return this.montoPagar() / 0.50;
        if (this._carnet == 1)
            return this.montoPagar() - 400;
        return this.montoPagar();
    }
}
