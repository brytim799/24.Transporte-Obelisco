import Cl_Cliente from "./Cl_Cliente.js";
import Cl_Trasportista from "./Cl_Trasportista.js";

const cliente1: Cl_Cliente = new Cl_Cliente("Miguel", 1, 1, 0);
const cliente2: Cl_Cliente = new Cl_Cliente("Ana", 2, 1, 0);
const cliente3: Cl_Cliente = new Cl_Cliente("Mery", 1, 1, 0);
const cliente4: Cl_Cliente = new Cl_Cliente("Pedro", 2, 1, 0);

const transportista: Cl_Trasportista = new Cl_Trasportista();
transportista.procesarCliente(cliente1);
transportista.procesarCliente(cliente2);
transportista.procesarCliente(cliente3);
transportista.procesarCliente(cliente4);

const salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `El cliente ${cliente1.nombre} debe pagar: ${cliente1.montoDefinitivo()}<br>
    El cliente ${cliente2.nombre} debe pagar: ${cliente2.montoDefinitivo()}<br>
    El cliente ${cliente3.nombre} debe pagar: ${cliente3.montoDefinitivo()}<br>
    El cliente ${cliente4.nombre} debe pagar: ${cliente4.montoDefinitivo()}<br><br>
    Total Ganancias: ${transportista.totalGanancias()}<br>
    Promedio Ganancias: ${transportista.promedioGanancias()}<br>
    Mayor Tipo de Cliente: ${transportista.mayorTipoCliente()}`;
}
else {
    console.error("El trasportista se fue pa` la casa");
}