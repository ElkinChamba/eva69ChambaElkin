<script setup>
import { onMounted, ref } from 'vue';
import ReservaForm from './components/ReservaForm.vue';
import ReservaList from './components/ReservaList.vue';
import { obtenerReservas } from './services/reservasApi.js';

const reservas = ref([]);
const cargando = ref(true);
const errorCarga = ref('');

async function cargarReservas() {
  cargando.value = true;
  errorCarga.value = '';
  try {
    reservas.value = await obtenerReservas();
  } catch (error) {
    errorCarga.value = error.message || 'No se pudo obtener la lista de reservas.';
  } finally {
    cargando.value = false;
  }
}

async function manejarReservaRegistrada() {
  await cargarReservas();
}

onMounted(() => {
  cargarReservas();
});
</script>

<template>
  <div class="pagina">
    <header class="encabezado">
      <div class="contenedor">
        <h1>Sistema de Reservas de Alojamiento</h1>
        <p>Registra reservas, calcula tarifas automáticamente y consulta los registros guardados.</p>
      </div>
    </header>

    <main class="contenedor contenido-principal">
      <ReservaForm @reserva-registrada="manejarReservaRegistrada" />
      <ReservaList
        :reservas="reservas"
        :cargando="cargando"
        :error="errorCarga"
        @reintentar="cargarReservas"
      />
    </main>
  </div>
</template>
