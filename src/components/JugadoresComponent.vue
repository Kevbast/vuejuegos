<template>
  <h1>Lista de Jugadores</h1>
  <div class="table-responsive" v-if="jugadores">
        <table class="table table-primary">
            <thead>
                <tr>
                    <th scope="col">idJugador</th>
                    <th scope="col">nombre</th>
                    <th scope="col">posicion</th>
                    <th scope="col">imagen</th>
                    <th scope="col">fechaNacimiento</th>
                    <th scope="col">pais</th>
                    <th scope="col">idEquipo</th>
                </tr>
            </thead>
            <tbody>
                    <tr v-for="jugador in jugadores" :key="jugador">
                        <td>{{jugador.idJugador}}</td>
                        <td>{{jugador.nombre}}</td>
                        <td>{{jugador.posicion}}</td>
                        <td><img :src="jugador.imagen" style="width: 150px;height: 150px;"></td>
                        <td>{{jugador.fechaNacimiento}}</td>
                        <td>{{jugador.pais}}</td>
                        <td>{{jugador.idEquipo}}</td>
                    </tr>                
            </tbody>
        </table>
    </div>


</template>

<script>
import ServiceFutbol from '@/services/ServiceFutbol';
const service = new ServiceFutbol();
export default {
name:"JugadoresComponent",
data(){
    return{
        jugadores:[]
    }
},mounted(){
this.loadJugadores();
},methods:{
   loadJugadores(){
    service.getJugadoresNombre(this.$route.params.nombre).then(result=>{
        this.jugadores=result;
        console.log("JUGADORES CARGADOS!!")
    })
    }
   } 
,watch:{
    '$route.params.nombre'(nextVal,oldVal){//SE PODRÍA CREAR UN MÉTODO PARA EL GET
        if(nextVal!=oldVal){
            this.loadJugadores();
        }
    }
}

}

</script>

<style>

</style>