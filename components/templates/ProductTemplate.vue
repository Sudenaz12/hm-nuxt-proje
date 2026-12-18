<template>
  <section class="pdp"><div><slot name="gallery" /></div><div><slot name="info" /></div></section>
  <slot name="below" />
  <slot name="crumb" />
</template>
<style scoped>.pdp{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}@media(max-width:760px){.pdp{grid-template-columns:1fr}}</style>
