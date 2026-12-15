<script setup lang="ts">
const sections = [
  { id: 'about', label: 'About' },
  { id: 'experiences', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
];
const active = ref('about');

onMounted(() => {
  const targets = sections.map(({ id }) => document.getElementById(id)!);

  function updateActive() {
    // Match the reading position even when a section is several screens tall.
    const marker = Math.min(window.innerHeight * 0.3, 300);
    active.value = targets.findLast((section) => section.getBoundingClientRect().top <= marker)?.id ?? 'about';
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
    <ul class="flex flex-wrap gap-x-6 lg:flex-col lg:items-start">
      <li v-for="section in sections" :key="section.id">
        <a :href="`#${section.id}`" :aria-current="active === section.id ? 'location' : undefined">
          {{ section.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-block: 0.75rem;
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #b2a5af;
  transition: color 200ms;
}

a:is(:hover, :focus-visible, [aria-current]) {
  color: var(--color-rose-300);
}

@media (width >= 64rem) {
  a::before {
    content: '';
    width: 2rem;
    height: 1px;
    background: currentColor;
    opacity: 0.5;
    transition:
      width 200ms,
      opacity 200ms;
  }

  a:is(:hover, :focus-visible, [aria-current])::before {
    width: 4rem;
    opacity: 1;
  }
}
</style>
