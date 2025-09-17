export default class Cl_Taller {
    _acMontos;
    _cntTipo1;
    _cntTipo2;
    _cntTipo3;
    _tipoAbundante;
    _tipoEmpate;
    constructor() {
        this._acMontos = 0;
        this._cntTipo1 = 0;
        this._cntTipo2 = 0;
        this._cntTipo3 = 0;
        this._tipoAbundante = "";
        this._tipoEmpate = "";
    }
    procesarParticipantes(participante) {
        this._acMontos += participante.montoAPagar();
        if (participante.tipo === 1) {
            this._cntTipo1++;
        }
        else if (participante.tipo === 2) {
            this._cntTipo2++;
        }
        else if (participante.tipo === 3) {
            this._cntTipo3++;
        }
        else
            console.log("tipo de participante inexistente");
    }
    tipoCuantioso() {
        if (this._cntTipo1 > this._cntTipo2 && this._cntTipo1 > this._cntTipo3) {
            return this._tipoAbundante = "estudiante";
        }
        else if (this._cntTipo2 > this._cntTipo1 && this._cntTipo2 > this._cntTipo3) {
            return this._tipoAbundante = "profesor";
        }
        else if (this._cntTipo3 > this._cntTipo1 && this._cntTipo3 > this._cntTipo2) {
            return this._tipoAbundante = "invitado";
        }
        else
            return this._tipoAbundante = "";
    }
    cuantiosoEmpate() {
        if (this._cntTipo1 === this._cntTipo2 && this._cntTipo1 === this._cntTipo3) {
            return this._tipoEmpate = "estudiante, profesor e invitado";
        }
        else if (this._cntTipo1 === this._cntTipo2 && this._cntTipo1 > this._cntTipo3) {
            return this._tipoEmpate = "estudiante y profesor";
        }
        else if (this._cntTipo1 === this._cntTipo3 && this._cntTipo1 > this._cntTipo2) {
            return this._tipoEmpate = "estudiante e invitado";
        }
        else if (this._cntTipo2 === this._cntTipo3 && this._cntTipo2 > this._cntTipo1) {
            return this._tipoEmpate = "profesor e invitado";
        }
        else
            return this._tipoEmpate = "";
    }
    impuestoOrganizadores() {
        return (this._acMontos * 30 / 100);
    }
    totalPagos() {
        return this._acMontos;
    }
    obtenerTipoCuantioso() {
        return this.tipoCuantioso();
    }
    obtenerEmpate() {
        return this.cuantiosoEmpate();
    }
}
