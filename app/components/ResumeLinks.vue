<script setup lang="ts">
const menu = useTemplateRef('menu');
const languages = useTemplateRef('languages');
const opensAbove = ref(false);

function positionMenu() {
  if (!menu.value?.open || !languages.value) return;
  const { bottom } = menu.value.getBoundingClientRect();
  opensAbove.value = bottom + languages.value.offsetHeight + 16 > window.innerHeight;
}

function dismiss(event: Event) {
  if (menu.value?.open && !menu.value.contains(event.target as Node)) menu.value.open = false;
}

function close() {
  if (!menu.value) return;
  menu.value.open = false;
  menu.value.querySelector('summary')?.focus();
}

onMounted(() => {
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismiss);
  document.removeEventListener('focusin', dismiss);
});
</script>

<template>
  <details ref="menu" class="relative" @toggle="positionMenu" @keydown.esc="close">
    <summary>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM14 2v6h5M8 12h8m-8 4h6" />
      </svg>
      Résumé
      <svg class="chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="m3 6 5 5 5-5" />
      </svg>
    </summary>
    <div ref="languages" :class="{ above: opensAbove }" @click="close">
      <ExternalLink href="./resume_en.pdf" hreflang="en">English</ExternalLink>
      <ExternalLink href="./resume_it.pdf" hreflang="it" lang="it">Italiano</ExternalLink>
    </div>
  </details>
</template>

<style scoped>
summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding-inline: 1.25rem;
  min-height: 3.1rem;
  font-size: 0.96rem;
  font-weight: 540;
  letter-spacing: -0.02em;
  list-style: none;
  color: var(--paper);
  background: var(--ink);
  border-radius: 0.35rem;
  cursor: pointer;
  transition: background 220ms;
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover,
details[open] summary {
  background: var(--accent);
}

.chevron {
  transition: transform 240ms;
}

details[open] .chevron {
  transform: rotate(180deg);
}

div {
  position: absolute;
  z-index: 1;
  top: calc(100% + 0.5rem);
  left: 0;
  min-width: max(100%, 9rem);
  border-radius: 0.35rem;
  background: var(--paper);
  border: 1px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  padding: 0.25rem;
  font-size: 0.9rem;
  animation: rise 250ms var(--ease);
}

.above {
  top: auto;
  bottom: calc(100% + 0.5rem);
}

a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.7rem 0.8rem;
}

a:hover {
  background: #b63e2110;
}

@media (width < 26rem) {
  summary {
    gap: 0.48rem;
    padding-inline: 1rem;
    min-height: 2.85rem;
    font-size: 0.875rem;
  }
}
@media (width < 23rem) {
  summary svg:first-child {
    display: none;
  }
}
</style>
