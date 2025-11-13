import Global from "../Global";
import axios from "axios";
var urlSeries=Global.apiFutbol;
export default class ServiceFutbol{
    
    getEquipos(){
        return new Promise(function(resolve){
        let request="api/equipos";
            axios.get(urlSeries+request).then(response=>{
                console.log(response.data);
                resolve(response.data);
            })
        })
    }

    getJugadoresEquipo(idEquipo){ 
        return new Promise(function(resolve){
        let request = "api/jugadores/jugadoresequipos/" + idEquipo;
            axios.get(urlSeries+request).then(response=>{
                console.log(response.data);
                resolve(response.data);
            })
        })
    }
    findEquipo(idEquipo){
     return new Promise(function(resolve){
        let request = "api/equipos/" + idEquipo;
            axios.get(urlSeries+request).then(response=>{
                console.log(response.data);
                resolve(response.data);
            })
        })   
    }

    getJugadoresNombre(nombre){
       return new Promise(function(resolve){
        let request = "api/jugadores/buscarjugadores/" + nombre;
            axios.get(urlSeries+request).then(response=>{
                console.log(response.data);
                resolve(response.data);
            })
        })  
    }


}