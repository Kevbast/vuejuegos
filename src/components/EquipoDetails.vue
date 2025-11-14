<template>
    <section class="equipo-page">
        <div class="header-row">
            <h1>Detalles del equipo</h1>
        </div>

        <div v-if="loading" class="center">
            <img class="spinner" src="https://cdn.dribbble.com/users/379146/screenshots/15939674/loading.gif" alt="Cargando" />
        </div>

        <div v-else-if="error" class="center error">
            <p>{{ error }}</p>
        </div>

        <div v-else class="team-layout">
            <!-- SECCIÓN IZQUIERDA: EQUIPO -->
            <aside class="team-section">
                <div class="team-card">
                    <div class="team-banner">
                        <img :src="datosEquipo.equipo.imagen" :alt="datosEquipo.equipo.nombre" class="banner-bg" />
                        <div class="banner-overlay"></div>
                        <div class="team-logo-container">
                            <img :src="datosEquipo.equipo.imagen" :alt="datosEquipo.equipo.nombre" class="team-logo" />
                        </div>
                    </div>

                    <div class="team-info">
                        <h2 class="team-name">{{ datosEquipo.equipo.nombre }}</h2>
                        <div class="champions-badge">
                            <span class="trophy-icon">🏆</span>
                            <span>{{ datosEquipo.equipo.champions }} Champions</span>
                        </div>
                        <p class="team-description">{{ datosEquipo.equipo.descripcion }}</p>
                        <a v-if="datosEquipo.equipo.web" :href="datosEquipo.equipo.web" target="_blank" class="team-link">Web oficial</a>
                    </div>
                </div>
            </aside>

            <!-- SECCIÓN DERECHA: JUGADORES -->
            <main class="players-section">
                <div class="players-header">
                    <span class="user-icon">👥</span>
                    <h3>Plantilla</h3>
                </div>

                <div class="players-grid">
                    <div class="player-card" v-for="jugador in datosEquipo.jugadores" :key="jugador">
                        <div class="player-image-container">
                            <img :src="jugador.imagen" :alt="jugador.nombre" />
                            <span class="position-badge">{{ jugador.posicion }}</span>
                        </div>
                        <div class="player-info">
                            <h4>{{ jugador.nombre }}</h4>
                            <div class="player-details">
                                <div class="detail-row">
                                    <span class="icon">📅</span>
                                    <span class="label">Nacimiento:</span>
                                    <span class="value">{{ jugador.fechaNacimiento}}</span>
                                </div>
                                <div class="detail-row">
                                    <span class="icon">📍</span>
                                    <span class="label">País:</span>
                                    <span class="value">{{ jugador.pais }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </section>
</template>

<script>
import ServiceFutbol from '@/services/ServiceFutbol';
const service = new ServiceFutbol();
export default {
    name: 'EquipoDetails',
    data() {
        return {
            datosEquipo: {
                equipo: {
                    idEquipo: 0,
                    nombre: '',
                    imagen: '',
                    champions: 0,
                    web: '',
                    descripcion: '',
                    finalista: 0
                },
                jugadores: []
            },
            loading: true,
            error: null
        };
    },
    mounted() {
        this.loadDatosEquipo();
    },
    methods: {
        loadDatosEquipo() {
            this.loading = true;
            this.error = null;
            const id = this.$route.params.idEquipo;
            //Para poner delay a la petición elegida
            //const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
            //const delayedJugadoresPromise = delay(2000).then(() => service.getJugadoresEquipo(id));
            Promise.all([
                service.findEquipo(id), 
                service.getJugadoresEquipo(id)
                //delayedJugadoresPromise // Esta Promesa empieza a esperar antes de llamar al servicio
                ])
                .then(([equipo, jugadores]) => {
                    this.datosEquipo.equipo = equipo;
                    this.datosEquipo.jugadores = jugadores;
                })
                .catch(err => {
                    console.error('Error cargando datos del equipo:', err);
                    this.error = 'No se pudieron cargar los datos. Inténtalo de nuevo.';
                })
                .finally(() => {
                    this.loading = false;
                });
        }
    },
    watch: {
        '$route.params.idEquipo'(nextVal, oldVal) {
            if (nextVal != oldVal) {
                this.loadDatosEquipo();
            }
        }
    }
};
</script>

<style scoped>
/* Layout */
.equipo-page {
    padding: 16px;
    font-family: Arial, Helvetica, sans-serif;
    color: #222;
}
.header-row h1 {
    margin: 0 0 12px 0;
    font-size: 22px;
}
.center {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px 0;
}
.spinner {
    width: 64px;
    height: 64px;
}
.error p {
    color: #b00020;
    background: #ffe8e8;
    padding: 12px 16px;
    border-radius: 6px;
}

.team-layout {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 20px;
    align-items: start;
}

.team-card {
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 6px 18px rgba(0,0,0,0.06);
}
.team-banner {
    position: relative;
    height: 140px;
    overflow: hidden;
}
.banner-bg {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
.banner-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.35));
}
.team-logo-container {
    position: absolute;
    left: 50%;
    bottom: -28px;
    transform: translateX(-50%);
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 18px rgba(0,0,0,0.12);
}
.team-logo {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 50%;
}
.team-info {
    padding: 44px 16px 16px 16px;
    text-align: center;
}
.team-name {
    margin: 0 0 6px 0;
    font-size: 20px;
}
.champions-badge {
    display: inline-flex;
    gap: 6px;
    align-items: center;
    background: #f5f5f5;
    padding: 6px 10px;
    border-radius: 20px;
    font-size: 13px;
}
.team-description {
    margin-top: 10px;
    font-size: 14px;
    color: #444;
}
.team-link {
    display: inline-block;
    margin-top: 10px;
    color: #1565c0;
    text-decoration: none;
}

.players-section {
    background: #fff;
    padding: 16px;
    border-radius: 8px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.04);
}
.players-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
}
.players-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
}
.player-card {
    background: #fafafa;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: stretch;
}
.player-image-container {
    position: relative;
    height: 110px;
    background: #eaeaea;
}
.player-image-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.position-badge {
    position: absolute;
    left: 8px;
    bottom: 8px;
    background: gold;
    color: #000;
    padding: 4px 8px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 12px;
}
.player-info {
    padding: 8px 10px 12px 10px;
}
.player-info h4 {
    margin: 0 0 6px 0;
    font-size: 15px;
}
.detail-row {
    display: flex;
    gap: 6px;
    font-size: 13px;
    color: #555;
}

@media (max-width: 800px) {
    .team-layout {
        grid-template-columns: 1fr;
    }
}
</style>