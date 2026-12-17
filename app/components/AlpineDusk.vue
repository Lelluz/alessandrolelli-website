<script setup lang="ts">
const props = defineProps<{ section: string }>();
const landscape = './images/dolomites';

// Trace a different constellation for each stop in the navigation.
const constellations: Record<string, [number, number][]> = {
  about: [
    [10, 28],
    [41, 18],
    [63, 24],
    [84, 40],
    [140, 32],
    [134, 64],
    [96, 68],
  ],
  experiences: [
    [9, 40],
    [37, 71],
    [68, 26],
    [116, 49],
    [143, 12],
  ],
  projects: [
    [21, 64],
    [48, 39],
    [76, 46],
    [96, 16],
    [132, 28],
    [109, 63],
    [86, 73],
  ],
};

const stars = computed(() => constellations[props.section] ?? []);
const line = computed(() => stars.value.join(' ') + (props.section === 'about' ? ' 84,40' : ''));
</script>

<template>
  <div class="scene" aria-hidden="true">
    <picture>
      <source type="image/avif" :srcset="`${landscape}-small.avif 800w, ${landscape}.avif 1536w`" sizes="(min-width: 64rem) 53vw, 100vw" />
      <img :src="`${landscape}.webp`" width="1104" height="736" fetchpriority="high" alt="" />
    </picture>
    <div class="sky"></div>
    <div :key="section" class="constellation">
      <svg viewBox="0 0 152 88" fill="currentColor">
        <polyline :points="line" fill="none" stroke="currentColor" stroke-opacity=".38" stroke-width=".7" pathLength="1" />
        <g v-for="([x, y], i) in stars" :key="i" :transform="`translate(${x} ${y})`">
          <circle r="4.5" opacity=".1" />
          <circle r="1.45" />
          <path v-if="i === 0 || i === 4" d="M0-6Q.6-.6 5 0Q.6.6 0 6Q-.6.6-5 0Q-.6-.6 0-6" />
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.scene {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background: radial-gradient(ellipse at 42% 70%, #35101c, transparent 70%);
}

img {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: var(--landscape);
  object-fit: cover;
  mask-image: linear-gradient(transparent, black 32%, black 63%, #0009 77%, transparent 94%);
}

.sky {
  position: absolute;
  inset: 0 0 30%;
  background: url('~/assets/stars.svg') repeat;
  mask-image: linear-gradient(black, #0005 20%, #0009 41%, black 74%, transparent);
}

.constellation {
  position: absolute;
  width: clamp(5rem, 19%, 9rem);
  right: 12%;
  bottom: calc(var(--landscape) * 0.78);
  color: #ffbcc6;
  opacity: 0.75;
}

@media (width >= 64rem) {
  .scene {
    --fade: clamp(0%, 53vw - 68rem, 18%);
    left: auto;
    right: -6%;
    width: 106%;
    max-width: 68rem;
    mask-image: linear-gradient(90deg, transparent, black var(--fade), black 59%, #000e 70%, transparent 92%);
  }

  .constellation {
    right: 22%;
    bottom: 51%;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .constellation svg {
    animation: rise 900ms var(--ease);
  }

  polyline {
    stroke-dasharray: 1;
    animation: trace 1.7s ease-out;
  }

  g path {
    animation: twinkle 1.8s 0.3s ease-in-out;
  }

  g:first-of-type path {
    animation-delay: 1.2s;
  }

  .constellation::after {
    content: '';
    position: absolute;
    top: -25%;
    right: 5%;
    width: 80%;
    height: 1px;
    background: linear-gradient(90deg, #ffe2e6, #ff96ab77 23%, transparent);
    opacity: 0;
    animation: meteor 1.25s 0.6s ease-in;
  }

  @supports (animation-timeline: scroll()) {
    .sky {
      animation: drift linear both;
      animation-timeline: scroll(root);
    }

    img {
      transform-origin: 50% 80%;
      animation: approach linear both;
      animation-timeline: scroll(root);
    }
  }
}

@keyframes trace {
  from {
    stroke-dashoffset: 1;
  }
}

@keyframes twinkle {
  50% {
    transform: scale(1.7) rotate(90deg);
  }
  to {
    transform: rotate(180deg);
  }
}

@keyframes meteor {
  0% {
    transform: rotate(-32deg) translateX(100%);
  }
  45% {
    opacity: 0.95;
  }
  100% {
    transform: rotate(-32deg) translateX(-175%);
  }
}

@keyframes drift {
  to {
    transform: translateY(-12%);
  }
}

@keyframes approach {
  to {
    transform: scale(1.075);
  }
}
</style>
