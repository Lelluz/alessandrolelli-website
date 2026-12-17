<script setup lang="ts">
const light = useTemplateRef('light');

onMounted(() => {
  const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

  function move(event: PointerEvent) {
    if (!light.value) return;
    light.value.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  }

  function update() {
    if (enabled.matches) window.addEventListener('pointermove', move, { passive: true });
    else window.removeEventListener('pointermove', move);
  }

  update();
  enabled.addEventListener('change', update);
  onBeforeUnmount(() => {
    enabled.removeEventListener('change', update);
    window.removeEventListener('pointermove', move);
  });
});
</script>

<template>
  <div ref="light" class="pointer-events-none fixed" aria-hidden="true"></div>
</template>

<style scoped>
div {
  display: none;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  div {
    display: block;
    inset: -25rem auto auto -25rem;
    width: 50rem;
    height: 50rem;
    background: radial-gradient(closest-side, #ee658810, transparent);
  }
}
</style>
