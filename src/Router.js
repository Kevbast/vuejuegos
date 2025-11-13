import { createWebHistory,createRouter } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import EquipoDetails from "./components/EquipoDetails.vue";
import JugadoresComponent from "./components/JugadoresComponent.vue";


const myRoutes=[
    {path:"/", component:HomeComponent},
    {path:"/detailsEquipo/:idEquipo", component:EquipoDetails},
    {path:"/jugadores/:nombre", component:JugadoresComponent},

]
const router=createRouter({
    history:createWebHistory(),
    routes:myRoutes
})

export default router;