import Cl_Cliente from "./Cl_Cliente";
export default class Cl_Trasportista {
    private _cnClientes: number = 0;
    private _cnClientesNormales: number = 0;
    private _cnClientesEstudiantes: number = 0;
    private _acGanancias: number = 0;
    constructor() {}

    procesarCliente(cliente: Cl_Cliente): void {
        this._cnClientes++;
        this._acGanancias += cliente.montoDefinitivo();
        if (cliente.tipo == 1)
            this._cnClientesNormales++;
        else
            this._cnClientesEstudiantes++;
    }

    totalGanancias(): number {
        return this._acGanancias;
    }

    promedioGanancias(): number {
        return this._acGanancias / this._cnClientes;
    }

    mayorTipoCliente(): string {
        if (this._cnClientesNormales > this._cnClientesEstudiantes)
            return "Normales";
        else if (this._cnClientesEstudiantes > this._cnClientesNormales)
            return "Estudiantes";
        else
            return "Iguales: Normales y Estudiantes";
    }
}