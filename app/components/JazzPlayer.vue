<script setup lang="ts">
const playing = defineModel<boolean>({ required: true });
const track = useTemplateRef('track');
const failed = ref(false);
const label = computed(() => (playing.value ? 'Pause jazz' : 'Play jazz'));

// Some WebKit builds pause at zero after rewinding a completed loop.
function resumeLoop() {
  const audio = track.value;
  if (!audio?.paused || audio.currentTime !== 0 || !audio.played.length) return;
  if (audio.played.end(audio.played.length - 1) >= audio.duration) void toggle();
}

async function toggle() {
  const audio = track.value;
  if (!audio) return;
  if (!audio.paused) {
    audio.pause();
    return;
  }

  if (failed.value) audio.load();
  failed.value = false;
  try {
    await audio.play();
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    playing.value = false;
    failed.value = true;
  }
}
</script>

<template>
  <div class="player">
    <audio ref="track" src="./after-hours.mp3" preload="none" loop @playing="playing = true" @pause="playing = false" @seeked="resumeLoop" />
    <button type="button" :aria-label="label" @click="toggle">
      <svg class="control" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="currentColor" />
        <path v-if="playing" d="M11 10h3.5v12H11zm6.5 0H21v12h-3.5z" fill="var(--paper)" />
        <path v-else d="M12.5 9.8v12.4L23 16z" fill="var(--paper)" />
      </svg>
      <span class="label">{{ label }}</span>
      <svg class="wave" viewBox="0 0 54 28" aria-hidden="true">
        <path
          v-for="(size, i) in [3, 9, 17, 7, 14, 23, 12, 6, 14, 20, 10, 15, 7, 3]"
          :key="i"
          :d="`M${1 + i * 4} ${14 - size / 2}v${size}`"
          :style="{ animationDelay: `-${i * 0.17}s` }"
        />
      </svg>
    </button>
    <p v-if="failed" role="status">Couldn’t load the track. Press play to retry.</p>
  </div>
</template>

<style scoped>
.player {
  position: relative;
  justify-self: end;
}

button {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 2.75rem;
  font-size: 0.9375rem;
  font-weight: 550;
  letter-spacing: -0.02em;
  cursor: pointer;
}

.control {
  width: 2rem;
  transition:
    color 250ms,
    transform 250ms var(--ease);
}
button:is(:hover, :focus-visible) .control {
  color: var(--accent);
  transform: scale(1.09);
}

.wave {
  width: 3.375rem;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-linecap: round;
  margin-left: 0.25rem;
}
.playing .wave path {
  transform-origin: center;
  animation: pulse var(--beat) ease-in-out infinite alternate;
}

@keyframes pulse {
  0%,
  100% {
    transform: scaleY(0.32);
  }
  40% {
    transform: scaleY(1.1);
  }
  64% {
    transform: scaleY(0.55);
  }
  80% {
    transform: scaleY(0.9);
  }
}

p {
  position: absolute;
  right: 0;
  top: 100%;
  width: 14rem;
  padding: 1rem;
  border: 1px solid;
  background: var(--paper);
  font-size: 0.875rem;
}

@media (width < 53rem) {
  .wave {
    display: none;
  }
}
@media (width < 36rem) {
  button {
    gap: 0.3rem;
  }
  .label {
    display: none;
  }
  .wave {
    display: block;
    width: 2rem;
    margin: 0;
    stroke-width: 2.5;
  }
}
@media (scripting: none) {
  button {
    display: none;
  }
}
</style>
