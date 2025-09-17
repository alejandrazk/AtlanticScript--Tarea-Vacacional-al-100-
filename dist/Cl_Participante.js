export default class Cl_Participante {
    _cedula;
    _tipo;
    _edad;
    constructor(cedula, tipo, edad) {
        this._cedula = cedula;
        this._tipo = +tipo;
        this._edad = +edad;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set edad(edad) {
        this._edad = edad;
    }
    get edad() {
        return this._edad;
    }
    tipoParticipante() {
        switch (this._tipo) {
            case 1: return "estudiante";
            case 2: return "profesor";
            case 3: return "invitado";
            default: return "tipo inexistente";
        }
    }
    montoAPagar() {
        if (this.tipoParticipante() === "estudiante") {
            return 10;
        }
        else if (this.tipoParticipante() === "profesor") {
            return 15;
        }
        else if (this.tipoParticipante() === "invitado") {
            return 20;
        }
        else {
            return 0;
        }
    }
}
