<script setup lang="ts">
const sections = [
  { id: 'about', label: 'About' },
  { id: 'experiences', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
];
const active = ref('');

onMounted(() => {
  const targets = sections.map(({ id }) => document.getElementById(id)!);

  function updateActive() {
    const marker = Math.max(140, Math.min(window.innerHeight * 0.3, 300));
    active.value = targets.findLast((section) => section.getBoundingClientRect().top <= marker)?.id ?? '';
  }

  updateActive();
  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('resize', updateActive);
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateActive);
    window.removeEventListener('resize', updateActive);
  });
});
</script>

<template>
  <nav aria-label="On this page">
    <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" :aria-current="active === section.id ? 'location' : undefined">
      {{ section.label }}
    </a>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: clamp(1.5rem, 3.4vw, 3.25rem);
}

a {
  position: relative;
  display: grid;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.96rem;
  font-weight: 520;
  letter-spacing: -0.02em;
  transition: color 220ms;
}

a::after {
  content: '';
  position: absolute;
  inset: auto 0 0.25rem;
  height: 2px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 450ms var(--ease);
}

a:is(:hover, :focus-visible, [aria-current]) {
  color: var(--accent);
}

a:is(:hover, :focus-visible, [aria-current])::after {
  transform: scaleX(1);
}

@media (width < 44rem) {
  nav {
    gap: clamp(0.65rem, 4vw, 1.5rem);
  }
  a {
    font-size: clamp(0.75rem, 3.35vw, 0.9375rem);
  }
}
@media (width < 22rem) {
  nav {
    gap: 0.6rem;
  }
}
</style>
