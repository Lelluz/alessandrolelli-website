<template>
  <div class="artwork" aria-hidden="true">
    <img alt="" src="~/assets/jazz-cat.webp" width="1448" height="1086" fetchpriority="high" />
    <svg viewBox="0 0 724 543" fill="currentColor">
      <!-- The notes and coffee vapour are drawn over the printed illustration. -->
      <g class="notes">
        <g transform="translate(548 83) rotate(13)">
          <path class="note" d="M1 0Q10 10 23 10Q25 23 5 15L5 42C4 57-21 56-17 43Q-15 35 0 36Z" />
        </g>
        <g transform="translate(596 25) rotate(-8)">
          <path class="note" d="M0 10 41 2 40 47C38 61 14 60 17 48Q19 40 34 40L35 17 5 23 5 54C3 68-22 67-18 54Q-15 46 0 47Z" />
        </g>
        <g transform="translate(672 92) rotate(22) scale(.65)">
          <path class="note" d="M0 0Q9 11 22 12Q24 24 6 16L5 44C3 58-21 57-18 45Q-15 36 0 37Z" />
        </g>
      </g>
      <g fill="var(--paper)">
        <path class="glint" d="M161 128Q164 159 185 161Q164 164 161 195Q158 164 137 161Q158 159 161 128Z" />
        <path class="glint" d="M113 194Q115 210 125 211Q115 212 113 228Q111 212 101 211Q111 210 113 194Z" />
      </g>
      <path class="glint" d="M80 56Q83 81 101 84Q83 86 80 111Q77 86 59 84Q77 81 80 56Z" />
      <g class="steam" fill="none" stroke="currentColor" stroke-linecap="round">
        <path pathLength="1" d="M43 431C18 405 63 394 40 366" />
        <path pathLength="1" d="M55 432C39 413 67 402 58 386" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.artwork {
  position: relative;
  user-select: none;
  width: 100%;
}

img {
  width: 100%;
  height: auto;
}

svg {
  position: absolute;
  inset: 0;
  overflow: visible;
  width: 100%;
}

.note,
.glint,
.steam path {
  transform-box: fill-box;
  transform-origin: center;
}

.note {
  animation: swing calc(var(--beat) * 6) ease-in-out infinite;
}
.notes > g:nth-child(2) .note {
  animation-delay: -1s;
  color: var(--accent);
}
.notes > g:last-child .note {
  animation-delay: -1.6s;
}

.playing .note,
.artwork:hover .note {
  animation-name: bounce;
  animation-duration: calc(2 * var(--beat));
}

.glint {
  animation: glint 5s ease-in-out infinite;
}
.glint:nth-child(2) {
  animation-delay: -1.2s;
}

.steam path {
  stroke-width: 2.5;
  stroke-dasharray: 1;
  opacity: 0.65;
  animation: steam 3.8s linear infinite;
}
.steam path + path {
  animation-delay: -2s;
  stroke-width: 2;
}

@keyframes steam {
  0% {
    stroke-dashoffset: 1;
    opacity: 0;
  }
  35% {
    opacity: 0.65;
  }
  85%,
  100% {
    stroke-dashoffset: -1;
    opacity: 0;
    transform: translateY(-12px);
  }
}

@keyframes swing {
  50% {
    transform: translateY(-6px) rotate(6deg);
  }
}
@keyframes bounce {
  22% {
    transform: translateY(-15px) rotate(-12deg);
  }
  50% {
    transform: translateY(3px) rotate(3deg);
  }
  72% {
    transform: translateY(-8px) rotate(9deg);
  }
}
@keyframes glint {
  0%,
  74%,
  100% {
    transform: scale(1);
  }
  84% {
    transform: scale(0.55);
  }
  90% {
    transform: scale(1.13);
  }
}
</style>
