export default class Cl_Trasportista {
    constructor() {
        this._cnClientes = 0;
        this._cnClientesNormales = 0;
        this._cnClientesEstudiantes = 0;
        this._acGanancias = 0;
    }
    procesarCliente(cliente) {
        this._cnClientes++;
        this._acGanancias += cliente.montoDefinitivo();
        if (cliente.tipo == 1)
            this._cnClientesNormales++;
        else
            this._cnClientesEstudiantes++;
    }
    totalGanancias() {
        return this._acGanancias;
    }
    promedioGanancias() {
        return this._acGanancias / this._cnClientes;
    }
    mayorTipoCliente() {
        if (this._cnClientesNormales > this._cnClientesEstudiantes)
            return "Normales";
        else if (this._cnClientesEstudiantes > this._cnClientesNormales)
            return "Estudiantes";
        else
            return "Iguales: Normales y Estudiantes";
    }
}
