<script setup lang="ts">
const sections = [
  { id: 'about', label: 'About' },
  { id: 'experiences', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
];
const active = defineModel<string>({ required: true });

onMounted(() => {
  const targets = sections.map(({ id }) => document.getElementById(id)!);

  function updateActive() {
    // Match the reading position even when a section is several screens tall.
    const marker = Math.max(100, Math.min(window.innerHeight * 0.3, 300));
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
    <ul>
      <li v-for="section in sections" :key="section.id">
        <a :href="`#${section.id}`" :aria-current="active === section.id ? 'location' : undefined">
          <span>{{ section.label }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
nav {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--night);
  border-bottom: 1px solid #fda4af24;
}

ul {
  display: flex;
  justify-content: space-between;
  margin-inline: var(--edge);
}

a {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 3.5rem;
  font-size: clamp(0.65rem, 2.85vw, 0.75rem);
  font-weight: 620;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #bdb1b9;
  transition: color 250ms;
}

a::before {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  height: 2px;
  background: currentColor;
  transform: scaleX(0);
  transition: transform 450ms var(--ease);
}

a:is(:hover, :focus-visible, [aria-current]) {
  color: var(--accent);
}

a[aria-current]::before {
  transform: scaleX(1);
}

@media (width >= 64rem) {
  nav {
    position: relative;
    margin-top: clamp(1rem, 11svh - 3.5rem, 3.5rem);
    border: none;
    background: none;
  }

  ul {
    flex-direction: column;
    align-items: start;
    margin: 0;
  }

  a {
    --stretch: 0;
    min-height: clamp(2.35rem, 5.5svh, 2.75rem);
    padding-left: 2.9rem;
    padding-right: 2.5rem;
  }

  a:is(:hover, :focus-visible) {
    --stretch: 0.4;
  }

  a[aria-current] {
    --stretch: 1;
  }

  a::before,
  a[aria-current]::before {
    inset: 50% auto auto 0;
    width: 1.75rem;
    height: 1px;
    transform-origin: left;
    transform: scaleX(calc(1 + var(--stretch) * 1.43));
    opacity: 0.5;
    transition:
      transform 420ms var(--ease),
      opacity 300ms;
  }

  a::after {
    content: '';
    position: absolute;
    top: calc(50% - 2.5px);
    left: calc(1.75rem - 3px);
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 10px 1px #ff829c9c;
    opacity: 0;
  }

  span,
  a::after {
    transform: translateX(calc(var(--stretch) * 2.5rem));
    transition:
      transform 420ms var(--ease),
      opacity 300ms;
  }

  a[aria-current]::before,
  a[aria-current]::after {
    opacity: 1;
  }
}
</style>
