export default class Cl_Participante{
    private _cedula : string
    private _tipo : number
    private _edad : number

    constructor(cedula:string,tipo:number,edad:number){
        this._cedula = cedula;
        this._tipo = +tipo;
        this._edad = +edad;
    }
    set cedula(cedula:string){
         this._cedula = cedula;
    }
    get cedula():string{
        return this._cedula;
    }

    set tipo(tipo:number){
         this._tipo = tipo;
    }
    get tipo():number{
        return this._tipo;
    }

    set edad(edad:number){
         this._edad = edad;
    }
    get edad():number{
        return this._edad;
    }

    tipoParticipante():string{
        switch (this._tipo){
            case 1: return "estudiante";
            case 2: return "profesor";
            case 3: return "invitado";
            default: return "tipo inexistente";
        }
         
    }
    montoAPagar():number{
        if(this.tipoParticipante() === "estudiante"){
            return 10
        }
        else if(this.tipoParticipante() === "profesor"){
            return 15
        }
        else if(this.tipoParticipante() === "invitado"){
            return 20
        }
        else{
            return 0
        }
    }
}