<template>
  <h1>JugadoresComponent</h1>
  
</template>

<script>
import ServiceFutbol from '@/services/ServiceFutbol';
const service = new ServiceFutbol();
export default {
name:"EquipoDetails",
data(){
    return{
        datosEquipo:{
            equipo:{
                idEquipo:0,
                nombre:"",
                imagen:"",
                champions:0,
                web:"",
                descripcion:"",
                finalista:0
            },
            jugadores:[]
        }
    }
},mounted(){
    this.loadDatosEquipo()
},methods:{
    loadDatosEquipo(){
       service.findEquipo(this.$route.params.idEquipo).then(result=>{
        this.datosEquipo.equipo=result;
        console.log("Equipo cargado");
        }) 
        service.getJugadoresEquipo(this.$route.params.idEquipo).then(result=>{
        this.datosEquipo.jugadores=result;
        console.log("Jugadores cargados");
        }) 


    }
},watch:{
    '$route.params.idEquipo'(nextVal,oldVal){//SE PODRÍA CREAR UN MÉTODO PARA EL GET
        if(nextVal!=oldVal){
            this.loadDatosEquipo();
        }
    }
}


}
</script>

<style>

</style>