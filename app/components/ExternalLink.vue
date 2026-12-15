<template>
  <a target="_blank" rel="noreferrer" class="external">
    <slot />&nbsp;<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path d="M3 13 13 3M4 3h9v9" />
    </svg>
  </a>
</template>

<style scoped>
a {
  transition: color 180ms;
}

svg {
  display: inline-block;
  vertical-align: -0.05em;
  width: 0.85em;
  color: var(--color-rose-300);
  transition: transform 180ms;
}

a:is(:hover, :focus-visible) {
  color: var(--color-rose-300);
}

a:is(:hover, :focus-visible) svg {
  transform: translate(2px, -2px);
}
</style>
