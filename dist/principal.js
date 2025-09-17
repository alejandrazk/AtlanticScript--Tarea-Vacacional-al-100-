/*TALLER CLOUD IDEs
Se desea llevar un control de los asistentes al taller de programación en la nube, para lo cual
se tiene los siguientes datos por participante: cédula, tipo (1=estudiante, 2=profesor, 3=invitado)
y edad. Los estudiantes pagan $10, los profesores $15 y los invitados $20. Se requiere determinar
el monto a pagar por cada participante, cuál es el tipo de participante más cuantioso, el total
recabado, y el impuesto que pagan los organizadores del taller, sabiendo que es el 30% de lo
vendido.
Al ser consultada por la forma como desean que se presente la salida, se suministra el siguiente
formato, sobre la base de los siguientes datos:
(cedula, tipo participante, edad)
(23111906, 1, 17) (14567890, 2, 45) (16556788, 3, 25) (23456789, 1, 18) */
import Cl_Participante from "./Cl_Participante.js";
import Cl_Taller from "./Cl_Taller.js";
let taller = new Cl_Taller();
let participante1 = new Cl_Participante("23111906", 1, 17);
let participante2 = new Cl_Participante("14567890", 2, 45);
let participante3 = new Cl_Participante("16556788", 3, 25);
let participante4 = new Cl_Participante("23456789", 1, 18);
taller.procesarParticipantes(participante1);
taller.procesarParticipantes(participante2);
taller.procesarParticipantes(participante3);
taller.procesarParticipantes(participante4);
let total = taller.totalPagos();
let impuesto = taller.impuestoOrganizadores();
let tipoCuantioso = taller.obtenerTipoCuantioso();
let tipoEmpate = taller.obtenerEmpate();
let salida = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `
        <p>Monto a pagar por el participante con cedula ${participante1.cedula}: ${participante1.montoAPagar()} $</p>
        <p>Monto a pagar por el participante con cedula ${participante2.cedula}: ${participante2.montoAPagar()} $</p>
        <p>Monto a pagar por el participante con cedula ${participante3.cedula}: ${participante3.montoAPagar()} $</p>
        <p>Monto a pagar por el participante con cedula ${participante4.cedula}: ${participante4.montoAPagar()} $</p>
        <br>
    `;
    /*hola,agregue el empate para que el código siga siendo funcional en caso
    de que no haya solo un tipo de participante cuantioso*/
    if (tipoCuantioso !== "") {
        salida.innerHTML += `
        <p>Tipo de participante más cuantioso es: ${tipoCuantioso}</p>`;
    }
    else {
        salida.innerHTML += `
        <p>Tipos de participantes más cuantiosos (empate): ${tipoEmpate}</p>`;
    }
    salida.innerHTML += `
        <p>Total recabado : ${total.toFixed(2)} $</p>
        <p>Impuesto que pagan los organizadores del taller : ${impuesto.toFixed(1)} $</p>`;
}
else
    console.log("error en la salida");
