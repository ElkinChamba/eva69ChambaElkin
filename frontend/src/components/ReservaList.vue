<script setup>
defineProps({
  reservas: {
    type: Array,
    required: true
  },
  cargando: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['reintentar']);

function formatearMoneda(valor) {
  return `USD ${Number(valor).toFixed(2)}`;
}

function esTotalAlto(total) {
  return Number(total) > 500;
}
</script>

<template>
  <section class="panel">
    <div class="listado-encabezado">
      <div>
        <h2 class="panel-titulo">Reservas registradas</h2>
        <p class="panel-descripcion">
          Listado actualizado de reservas guardadas en el sistema.
        </p>
      </div>
      <span class="contador-badge">
        {{ reservas.length }} {{ reservas.length === 1 ? 'reserva' : 'reservas' }}
      </span>
    </div>

    <div v-if="cargando" class="estado-vacio">
      Cargando reservas...
    </div>

    <div v-else-if="error" class="alerta alerta--error" role="alert">
      <span>{{ error }}</span>
      <button class="boton-secundario" type="button" @click="emit('reintentar')">
        Reintentar
      </button>
    </div>

    <div v-else-if="reservas.length === 0" class="estado-vacio">
      No hay reservas registradas todavía.
    </div>

    <div v-else class="reservas-grid">
      <article
        v-for="reserva in reservas"
        :key="reserva.codigo"
        class="reserva-card"
        :class="{ 'reserva-card--alerta': esTotalAlto(reserva.total) }"
      >
        <div class="reserva-cabecera">
          <div class="reserva-identificador">
            <span class="etiqueta-suave">Código</span>
            <strong class="reserva-codigo">{{ reserva.codigo }}</strong>
          </div>
          <div class="confirmacion-badge">
            <span class="etiqueta-suave">Confirmación</span>
            <strong>{{ reserva.codigo_confirmacion }}</strong>
          </div>
        </div>

        <dl class="reserva-detalles">
          <div class="detalle-item">
            <dt>Huésped</dt>
            <dd>{{ reserva.huesped }}</dd>
          </div>
          <div class="detalle-item">
            <dt>Alojamiento</dt>
            <dd>{{ reserva.alojamiento }}</dd>
          </div>
          <div class="detalle-item">
            <dt>Estadía</dt>
            <dd>{{ reserva.noches }} {{ reserva.noches === 1 ? 'noche' : 'noches' }}</dd>
          </div>
          <div class="detalle-item">
            <dt>Tarifa por noche</dt>
            <dd>{{ formatearMoneda(reserva.tarifa_noche) }}</dd>
          </div>
        </dl>

        <div class="reserva-total">
          <span>Total a pagar</span>
          <strong>{{ formatearMoneda(reserva.total) }}</strong>
        </div>

        <div v-if="esTotalAlto(reserva.total)" class="advertencia-total" role="note">
          <svg
            class="advertencia-icono"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Advertencia: el total de esta reserva supera los USD 500.</span>
        </div>
      </article>
    </div>
  </section>
</template>
