<script setup>
import { reactive, ref } from 'vue';
import { crearReserva } from '../services/reservasApi.js';

const emit = defineEmits(['reserva-registrada']);

const form = reactive({
  codigo: '',
  huesped: '',
  alojamiento: '',
  noches: '',
  tarifa_noche: ''
});

const enviando = ref(false);
const errorMensaje = ref('');
const exitoMensaje = ref('');

function limpiarFormulario() {
  form.codigo = '';
  form.huesped = '';
  form.alojamiento = '';
  form.noches = '';
  form.tarifa_noche = '';
}

async function manejarEnvio() {
  errorMensaje.value = '';
  exitoMensaje.value = '';

  const payload = {
    codigo: form.codigo,
    huesped: form.huesped,
    alojamiento: form.alojamiento,
    noches: form.noches === '' ? '' : Number(form.noches),
    tarifa_noche: form.tarifa_noche === '' ? '' : Number(form.tarifa_noche)
  };

  enviando.value = true;
  try {
    const nuevaReserva = await crearReserva(payload);
    limpiarFormulario();
    exitoMensaje.value = `Reserva ${nuevaReserva.codigo} registrada con éxito. Confirmación: ${nuevaReserva.codigo_confirmacion}.`;
    emit('reserva-registrada', nuevaReserva);
  } catch (error) {
    errorMensaje.value = error.message || 'Ocurrió un error al registrar la reserva.';
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <section class="panel">
    <h2 class="panel-titulo">Registrar nueva reserva</h2>
    <p class="panel-descripcion">
      Completa los datos para calcular el total y generar el código de confirmación.
    </p>

    <form class="formulario" novalidate @submit.prevent="manejarEnvio">
      <div class="campo">
        <label for="codigo">Código de reserva</label>
        <input
          id="codigo"
          v-model="form.codigo"
          type="text"
          placeholder="Ejemplo: RES-123"
          autocomplete="off"
        />
        <span class="campo-ayuda">Debe incluir un guion en la cuarta posición.</span>
      </div>

      <div class="campo">
        <label for="huesped">Nombre del huésped</label>
        <input
          id="huesped"
          v-model="form.huesped"
          type="text"
          placeholder="Ejemplo: Ana Perez"
          autocomplete="off"
        />
      </div>

      <div class="campo">
        <label for="alojamiento">Alojamiento</label>
        <input
          id="alojamiento"
          v-model="form.alojamiento"
          type="text"
          placeholder="Ejemplo: Aurora"
          autocomplete="off"
        />
      </div>

      <div class="fila-doble">
        <div class="campo">
          <label for="noches">Noches</label>
          <input
            id="noches"
            v-model="form.noches"
            type="number"
            min="1"
            step="1"
            placeholder="Ejemplo: 8"
          />
        </div>

        <div class="campo">
          <label for="tarifa_noche">Tarifa por noche (USD)</label>
          <input
            id="tarifa_noche"
            v-model="form.tarifa_noche"
            type="number"
            min="0"
            step="0.01"
            placeholder="Ejemplo: 100"
          />
        </div>
      </div>

      <div v-if="errorMensaje" class="alerta alerta--error" role="alert">
        {{ errorMensaje }}
      </div>

      <div v-if="exitoMensaje" class="alerta alerta--exito" role="status">
        {{ exitoMensaje }}
      </div>

      <button class="boton-primario" type="submit" :disabled="enviando">
        {{ enviando ? 'Guardando...' : 'Registrar reserva' }}
      </button>
    </form>
  </section>
</template>
