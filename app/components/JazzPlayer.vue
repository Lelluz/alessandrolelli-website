<script setup lang="ts">
const playing = defineModel<boolean>({ required: true });
const track = useTemplateRef('track');
const stations = useTemplateRef('stations');
const { presets, selected, active, state, message, volume, select, step, onPlaying, onPause, waitForAudio, unavailable } = useJukebox(track);
const status = { ready: 'Ready', tuning: 'Tuning in', playing: 'On air', stopped: 'Stopped', error: 'Unavailable' };

const action = computed(() => {
  if (!active.value) return 'Play';
  if (state.value === 'tuning') return 'Cancel';
  return 'Stop';
});
const icon = computed(() => (active.value ? 'M10.5 10.5h11v11h-11z' : 'M12.5 9.8v12.4L23 16z'));

function revealStation() {
  stations.value?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

watch(selected, revealStation, { flush: 'post' });
watch(state, (value) => {
  playing.value = value === 'playing';
});
</script>

<template>
  <div class="player">
    <audio ref="track" preload="none" @playing="onPlaying" @pause="onPause" @error="unavailable" @ended="unavailable" @waiting="active && waitForAudio()" />
    <button type="button" class="quick-play" :aria-label="`${action} jazz`" :title="`${action} ${selected.name}`" @click="select(selected)">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="currentColor" />
        <path :d="icon" fill="var(--paper)" />
      </svg>
    </button>
    <button type="button" class="opener" popovertarget="jukebox" aria-label="Jukebox" aria-controls="jukebox">
      <span>Jukebox</span>
      <svg class="wave" viewBox="0 0 54 28" aria-hidden="true">
        <path
          v-for="(size, i) in [3, 9, 17, 7, 14, 23, 12, 6, 14, 20, 10, 15, 7, 3]"
          :key="i"
          :d="`M${1 + i * 4} ${14 - size / 2}v${size}`"
          :style="{ animationDelay: `-${i * 0.17}s` }"
        />
      </svg>
      <svg class="chevron" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true">
        <path d="m3 6 5 5 5-5" />
      </svg>
    </button>

    <div id="jukebox" popover="auto" role="region" aria-label="Jazz jukebox" :data-state="state" @toggle="revealStation">
      <button type="button" class="close" popovertarget="jukebox" popovertargetaction="hide" aria-label="Close jukebox">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>

      <div class="deck">
        <svg class="turntable" viewBox="0 0 96 88" aria-hidden="true">
          <g class="platter">
            <circle cx="43" cy="44" r="41" fill="var(--ink)" />
            <circle
              v-for="r in [23, 27, 31, 35, 38]"
              :key="r"
              cx="43"
              cy="44"
              :r="r"
              stroke="var(--paper)"
              stroke-opacity=".22"
              stroke-width=".8"
              fill="none"
            />
            <path d="M5 38A39 39 0 0 1 32 7L38 25Q27 29 24 41ZM81 50A39 39 0 0 1 54 81L48 63Q59 59 62 47Z" fill="var(--paper)" opacity=".18" />
            <circle cx="43" cy="44" r="17" fill="var(--accent)" />
            <circle cx="43" cy="44" r="14" fill="none" stroke="var(--paper)" stroke-width=".7" />
            <circle cx="43" cy="44" r="3" fill="var(--paper)" />
            <path d="M34 38q9-9 18 0" fill="none" stroke="var(--paper)" stroke-width="1.4" />
          </g>
          <g class="arm" stroke="var(--ink)" stroke-linejoin="round">
            <path d="M88 12v41l-5 8" stroke-width="5" fill="none" />
            <path d="M88 12v41l-5 8" stroke="var(--paper)" stroke-width="2.4" fill="none" />
            <rect x="79" y="58" width="7" height="12" rx="1" transform="rotate(32 82 62)" fill="var(--accent)" stroke-width="1.5" />
            <circle cx="88" cy="12" r="6" fill="var(--paper)" stroke-width="2" />
            <circle cx="88" cy="12" r="2" fill="var(--ink)" />
          </g>
        </svg>
        <div class="display" role="status" aria-atomic="true">
          <p class="status">
            {{ status[state] }} <span>{{ presets.indexOf(selected) + 1 }} / {{ presets.length }}</span>
          </p>
          <div :key="selected.code" class="title">
            <p>{{ selected.name }}</p>
            <span>{{ selected.source }}</span>
          </div>
        </div>
      </div>

      <div ref="stations" class="presets" role="group" aria-label="Radio stations">
        <button
          v-for="preset in presets"
          :key="preset.code"
          type="button"
          class="preset"
          :aria-current="preset === selected ? 'true' : undefined"
          :aria-label="`${preset === selected ? action : 'Play'} ${preset.name}, ${preset.source}`"
          @click="select(preset)"
        >
          <span class="code">{{ preset.code }}</span>
          <span>{{ preset.name }}</span>
          <span v-if="preset === selected && active" class="meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <svg v-else viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <path d="M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
          </svg>
        </button>
      </div>
      <div class="controls">
        <button type="button" aria-label="Previous preset" @click="step(-1)">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h2v14H5zM19 5 8 12l11 7z" /></svg>
        </button>
        <button type="button" class="transport" :aria-label="`${action} ${selected.name}`" @click="select(selected)">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="15" fill="currentColor" />
            <path :d="icon" fill="var(--paper)" />
          </svg>
        </button>
        <button type="button" aria-label="Next preset" @click="step(1)">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 5h2v14h-2zM5 5l11 7-11 7z" /></svg>
        </button>
        <label class="volume">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 9h4l5-4v14l-5-4H3z" />
            <path v-if="volume" d="M15 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" stroke-width="1.6" fill="none" />
            <path v-else d="m15 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <input v-model.number="volume" type="range" min="0" max="1" step="0.01" aria-label="Volume" :aria-valuetext="`${Math.round(volume * 100)}%`" />
        </label>
      </div>
      <p v-if="message" class="notice" role="status">{{ message }}</p>
    </div>
    <p v-if="message" class="notice toast" role="status">{{ message }}</p>
  </div>
</template>

<style scoped>
.player,
button,
.controls,
.volume,
.deck,
.status,
.meter {
  display: flex;
  align-items: center;
}

.player {
  position: relative;
  justify-self: end;
}

button {
  justify-content: center;
  cursor: pointer;
  min-height: 2.75rem;
  transition:
    color 200ms,
    background-color 200ms,
    transform 300ms var(--ease);
}

button:is(:hover, :focus-visible) {
  color: var(--accent);
}

button:active {
  transform: translateY(1px);
}

button svg,
.volume svg {
  width: 1.3rem;
}

.quick-play {
  width: 2.75rem;
}
.quick-play svg {
  width: 2rem;
  transition: transform 300ms var(--ease);
}
.quick-play:hover svg,
.transport:hover svg {
  transform: scale(1.07);
}

.opener {
  gap: 0.6rem;
  font-size: 0.9375rem;
  font-weight: 550;
  letter-spacing: -0.02em;
  padding-left: 0.3rem;
}

.chevron {
  width: 0.85rem;
  transition: transform 350ms var(--ease);
}
.player:has(:popover-open) .chevron {
  transform: rotate(180deg);
}

.wave {
  width: 3rem;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-linecap: round;
}
.playing .wave path {
  transform-origin: center;
  animation: pulse var(--beat) ease-in-out infinite alternate;
}

#jukebox {
  position: fixed;
  inset: calc(var(--bar) + 0.65rem) calc((100% - var(--page-width)) / 2) auto auto;
  margin: 0;
  width: min(21.75rem, var(--page-width));
  max-height: calc(100dvh - var(--bar) - 1.65rem);
  overscroll-behavior: contain;
  overflow: auto;
  color: var(--ink);
  background: url('~/assets/paper.svg') var(--paper);
  border: 1.5px solid var(--ink);
  border-radius: 2.25rem 2.25rem 0.75rem 0.75rem;
  padding: 1.15rem 1.15rem 0.8rem;
  box-shadow:
    inset 0 0 0 4px var(--paper),
    inset 0 0 0 5px var(--accent),
    3px 4px 0 var(--ink),
    0 12px 30px #341c0d19;
  transform-origin: top right;
}

#jukebox:popover-open {
  display: flex;
  flex-direction: column;
  animation: open-deck 360ms var(--ease);
}

#jukebox button:focus-visible,
.volume input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.close {
  position: absolute;
  top: 0.55rem;
  right: 0.55rem;
  width: 2.5rem;
  border-radius: 50%;
  z-index: 1;
}

.deck {
  flex-shrink: 0;
  gap: 0.95rem;
  margin-bottom: 0.85rem;
}

.turntable {
  width: 28%;
  flex: none;
}

.platter {
  transform-origin: 43px 44px;
  animation: spin 3.4s linear infinite paused;
}
.arm {
  transform-origin: 88px 12px;
  transition: transform 560ms var(--ease);
}
[data-state='playing'] .platter {
  animation-play-state: running;
}
[data-state='playing'] .arm,
[data-state='tuning'] .arm {
  transform: rotate(22deg);
}

.status,
.code {
  font: 500 0.7rem/1.3 var(--font-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.status {
  gap: 0.4rem;
  color: var(--accent);
}
.status span {
  margin-left: 0.25rem;
  color: var(--muted);
  letter-spacing: 0;
  white-space: nowrap;
}
.status::before {
  content: '';
  width: 0.5rem;
  height: 0.5rem;
  border: 1px solid;
  border-radius: 50%;
}
[data-state='playing'] .status::before,
[data-state='tuning'] .status::before {
  background: currentColor;
}
[data-state='tuning'] .status::before {
  animation: blink 600ms ease-in-out alternate infinite;
}
.title {
  animation: rise 420ms var(--ease);
}
.title p {
  margin-block: 0.28rem 0.08rem;
  font: 580 1.55rem/1.1 var(--font-serif);
  letter-spacing: -0.015em;
}
.title span {
  display: block;
  font-size: 0.8125rem;
  color: var(--muted);
}

.presets {
  --row-height: 2.75rem;
  min-height: calc(var(--row-height) + 2px);
  max-height: calc(5 * var(--row-height) + 2px);
  border: 1px solid;
  border-radius: 0.4rem;
  overflow-y: scroll;
  overscroll-behavior: contain;
}

.preset {
  width: 100%;
  min-height: var(--row-height);
  justify-content: flex-start;
  gap: 0.9rem;
  padding-inline: 0.95rem;
  font-size: 0.9rem;
  letter-spacing: -0.015em;
  font-weight: 530;
}

.preset + .preset {
  border-top: 1px solid var(--line);
}

.preset:is(:hover, :focus-visible) {
  background: #b63e210e;
}

.code {
  color: var(--accent);
  font-size: 0.8rem;
  padding-right: 0.9rem;
  border-right: 1px solid var(--line);
}
.preset[aria-current] {
  color: var(--paper);
  background: var(--accent);
}
.preset[aria-current] .code {
  color: inherit;
  border-color: #ffffff66;
}
#jukebox .preset[aria-current]:focus-visible {
  outline-color: var(--paper);
  outline-offset: -4px;
}

.preset svg,
.meter {
  margin-left: auto;
  width: 1.15rem;
}
.meter {
  justify-content: space-between;
  height: 1.2rem;
}
.meter i {
  height: 60%;
  width: 2px;
  background: currentColor;
  animation: pulse 630ms ease-in-out infinite alternate;
}
.meter i:nth-child(2) {
  animation-delay: -330ms;
  height: 90%;
}
.meter i:nth-child(3) {
  animation-delay: -120ms;
  height: 75%;
}
.meter i:nth-child(4) {
  animation-delay: -510ms;
}

.controls {
  flex-shrink: 0;
  margin-top: 0.6rem;
  justify-content: space-between;
}
.controls button {
  width: 2.5rem;
  flex: none;
  border-radius: 50%;
}
.transport svg {
  width: 2.35rem;
  transition: transform 300ms var(--ease);
}
.volume {
  flex: 1;
  gap: 0.65rem;
  margin-inline: 1.35rem 0.35rem;
  min-width: 0;
}
.volume svg {
  flex: none;
}

.volume input {
  cursor: pointer;
  min-width: 0;
  width: 100%;
  height: 2.5rem;
  appearance: none;
  background:
    linear-gradient(var(--ink), var(--ink)) center / 100% 1px no-repeat,
    repeating-linear-gradient(to right, var(--muted) 0 1px, transparent 1px 5%) center / 100% 0.45rem no-repeat;
}
.volume input::-webkit-slider-thumb {
  appearance: none;
  width: 0.55rem;
  height: 1.15rem;
  border-radius: 2px;
  background: var(--accent);
  box-shadow: 0 0 0 2px var(--paper);
}
.volume input::-moz-range-thumb {
  width: 0.55rem;
  height: 1.15rem;
  border: 2px solid var(--paper);
  border-radius: 3px;
  background: var(--accent);
}
.notice {
  font-size: 0.825rem;
  margin-block: 0.25rem 0.35rem;
  color: var(--body);
}
.toast {
  position: absolute;
  top: 100%;
  right: 0;
  width: min(17rem, 85vw);
  background: var(--paper);
  padding: 0.75rem 1rem;
  border: 1px solid;
  border-radius: 0.35rem;
  box-shadow: 2px 2px 0 var(--ink);
}
#jukebox:popover-open + .toast {
  display: none;
}

@keyframes open-deck {
  from {
    opacity: 0;
    transform: translateY(-0.65rem) scale(0.94);
  }
}

@keyframes blink {
  to {
    opacity: 0.2;
  }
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

@media (width < 53rem) {
  .wave {
    display: none;
  }
}
@media (width < 36rem) {
  .quick-play {
    width: 2.25rem;
  }
  .opener {
    gap: 0.23rem;
  }
  .opener span {
    display: none;
  }
  .wave {
    display: block;
    width: 1.9rem;
    stroke-width: 2.6;
  }
}
@media (width < 24rem) {
  .title p {
    font-size: 1.28rem;
  }
  .title span {
    font-size: 0.75rem;
  }
  .deck {
    gap: 0.65rem;
  }
  .volume {
    margin-left: 0.65rem;
  }
  .quick-play svg {
    width: 1.75rem;
  }
  .opener {
    padding-left: 0;
  }
  .wave {
    width: 1.55rem;
  }
}
@media (width < 24rem), (height < 32rem) {
  .preset {
    padding-inline: 0.7rem;
    gap: 0.6rem;
  }
}
@media (width >= 35rem) and (height < 32rem) {
  #jukebox:popover-open {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    grid-template-areas: 'presets deck' 'presets controls' 'notice notice';
    align-items: center;
    column-gap: 1rem;
    width: min(32rem, var(--page-width));
    padding: 0.9rem;
    border-radius: 1rem;
  }
  .presets {
    --row-height: 2.35rem;
    grid-area: presets;
  }
  .deck {
    grid-area: deck;
    flex-direction: column;
    text-align: center;
    gap: 0.35rem;
    margin: 0;
  }
  .turntable {
    width: 3.9rem;
  }
  .status {
    justify-content: center;
  }
  .controls {
    grid-area: controls;
    margin: 0;
  }
  .volume {
    margin-left: 0.35rem;
    gap: 0.35rem;
  }
  .notice {
    grid-area: notice;
  }
}
@supports not selector(:popover-open) {
  #jukebox,
  .opener {
    display: none;
  }
}
@media (scripting: none) {
  .player {
    visibility: hidden;
  }
}
</style>
