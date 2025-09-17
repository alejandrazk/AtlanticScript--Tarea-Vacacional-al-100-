import Cl_Participante from "./Cl_Participante.js";

export default class Cl_Taller{
    
    private _acMontos:number;
    private _cntTipo1:number;
    private _cntTipo2:number;
    private _cntTipo3:number;
    private _tipoAbundante:string;
    private _tipoEmpate:string;

    constructor(){
        this._acMontos = 0;
        this._cntTipo1 = 0;
        this._cntTipo2 = 0;
        this._cntTipo3 = 0;
        this._tipoAbundante = "";
        this._tipoEmpate = "";
    }

    procesarParticipantes(participante:Cl_Participante):void{
        this._acMontos += participante.montoAPagar();

        if (participante.tipo === 1){
            this._cntTipo1++;
        }
        else if (participante.tipo === 2){
            this._cntTipo2++;
        }
        else if (participante.tipo === 3){
            this._cntTipo3++;
        }
        else console.log ("tipo de participante inexistente");
    }

    tipoCuantioso():string{
        if (this._cntTipo1 > this._cntTipo2 && this._cntTipo1 > this._cntTipo3){
            return this._tipoAbundante = "estudiante";
        }
        else if (this._cntTipo2 > this._cntTipo1 && this._cntTipo2 > this._cntTipo3){
            return this._tipoAbundante = "profesor";
        }
        else if (this._cntTipo3 > this._cntTipo1 && this._cntTipo3 > this._cntTipo2){
            return this._tipoAbundante = "invitado";
        }
        else return this._tipoAbundante = "";
    }

    cuantiosoEmpate():string{
        if (this._cntTipo1 === this._cntTipo2 && this._cntTipo1 === this._cntTipo3){
            return this._tipoEmpate = "estudiante, profesor e invitado";
        }
        else if (this._cntTipo1 === this._cntTipo2 && this._cntTipo1 > this._cntTipo3){
            return this._tipoEmpate = "estudiante y profesor";
        }
        else if (this._cntTipo1 === this._cntTipo3 && this._cntTipo1 > this._cntTipo2){
            return this._tipoEmpate = "estudiante e invitado";
        }
        else if (this._cntTipo2 === this._cntTipo3 && this._cntTipo2 > this._cntTipo1){
            return this._tipoEmpate = "profesor e invitado";
        }
        else return this._tipoEmpate = "";
    }

      impuestoOrganizadores():number{
        return (this._acMontos * 30/100);
    }

      totalPagos():number{
        return this._acMontos;
      }

      obtenerTipoCuantioso():string{
        return this.tipoCuantioso();
      }

      obtenerEmpate():string{
        return this.cuantiosoEmpate();
      }
}