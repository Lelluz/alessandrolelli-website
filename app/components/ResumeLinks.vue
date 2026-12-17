<script setup lang="ts">
const menu = useTemplateRef('menu');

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
  <details ref="menu" class="relative" @keydown.esc="close">
    <summary>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM14 2v6h5M8 12h8m-8 4h6" />
      </svg>
      Résumé
      <svg class="chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="m3 10 5-5 5 5" />
      </svg>
    </summary>
    <div @click="close">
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
  gap: 0.5rem;
  padding-inline: 1rem;
  min-height: 2.65rem;
  font-size: 0.875rem;
  font-weight: 550;
  list-style: none;
  color: #ffeef2;
  background: #100b0e8c;
  border: 1px solid #ffc5d14d;
  border-radius: 2rem;
  cursor: pointer;
  transition:
    background 220ms,
    border-color 220ms;
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover,
details[open] summary {
  background: #29151e;
  border-color: var(--accent);
}

.chevron {
  color: var(--accent);
  transition: transform 240ms;
}

details[open] .chevron {
  transform: rotate(180deg);
}

div {
  position: absolute;
  bottom: calc(100% + 0.5rem);
  right: 0;
  min-width: 100%;
  border-radius: 1rem;
  background: #160e14;
  border: 1px solid #ffc5d133;
  box-shadow: 0 8px 26px #0005;
  padding: 0.25rem;
  font-size: 0.875rem;
  color: #fff1f4;
  animation: rise 250ms var(--ease);
}

a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.7rem 0.8rem;
  border-radius: 0.75rem;
}

a:hover {
  background: #ff94ac14;
}

@media (width < 24rem) {
  summary {
    gap: 0.35rem;
    padding-inline: 0.7rem;
  }
}
</style>
