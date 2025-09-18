export default class Cl_Cliente {
    private _nombre: string;
    private _tipo: number;
    private _dia: number;
    private _carnet: number;
    constructor(nombre: string, tipo: number, dia: number, carnet: number) {
        this._nombre = nombre;
        this._tipo = tipo;
        this._dia = dia;
        this._carnet = carnet;
    }
    get nombre(): string {
        return this._nombre;
    }
    get tipo(): number {
        return this._tipo;
    }
    get dia(): number {
        return this._dia;
    }
    get carnet(): number {
        return this._carnet;
    }
    set nombre(nombre: string) {
        this._nombre = nombre;
    }
    set tipo(tipo: number) {
        this._tipo = tipo;
    }
    set dia(dia: number) {
        this._dia = dia;
    }
    set carnet(carnet: number) {
        this._carnet = carnet;
    }

    montoPagar(): number {
        if (this._tipo == 1) 
            return 1000;
        else
            return 500;
    }
    montoDefinitivo(): number {
        if (this._dia == 5 || this._dia == 6 || this._dia == 7)
            return this.montoPagar() / 0.50;
        if (this._carnet == 1)
            return this.montoPagar() - 400;
        return this.montoPagar();
    }
}