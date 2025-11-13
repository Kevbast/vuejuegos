<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container-fluid">
            <router-link class="navbar-brand" to="/">VUE SERVICIOS</router-link>
            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <router-link class="nav-link" to="/">Home</router-link>
                    </li>

                    <!-- DROPDOWN MENU -->
                    <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Equipos
                    </a>
                    <ul class="dropdown-menu" >
                         <li v-for="equipo in equipos" :key="equipo">
                            <router-link class="dropdown-item" :to="'/detailsEquipo/'+equipo.idEquipo">{{ equipo.nombre }}</router-link></li>
                    </ul>
                    </li>
                </ul>
                <!-- Espacio derecho: puedes añadir botones o formularios aquí -->
                 <form class="d-flex" v-on:submit.prevent="buscarJugador()">
                <input class="form-control me-2" type="search" v-model="nombre"  placeholder="Buscar jugador" aria-label="Search">
                <button class="btn btn-outline-success" type="submit">
                    Search
                </button>
                </form>
            </div>
        </div>
    </nav>
</template>

<script>
import ServiceFutbol from '@/services/ServiceFutbol';
const service = new ServiceFutbol();
export default {
    data(){
        return{
            nombre:"",
            equipos:[]
        }
    },mounted(){
        service.getEquipos().then(result=>{
            this.equipos=result
        })
    },methods:{
        buscarJugador(){
            console.log("Buscando.."+this.nombre);
            this.$router.push("/jugadores/"+ this.nombre);
        }
    }

}
</script>

<style>

</style>