const original = { code: 'B1', name: 'After Hours', source: 'Original instrumental', url: './after-hours.mp3' };

const presets = [
  { code: 'A1', name: 'Radio Swiss Jazz', source: 'Jazz & swing', url: 'https://stream.srg-ssr.ch/srgssr/rsj/mp3/128' },
  { code: 'A2', name: 'Swing', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-swing-midfi.mp3' },
  { code: 'A3', name: 'Frank Sinatra', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-franksinatra-midfi.mp3' },
  { code: 'A4', name: 'Dean Martin', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-deanmartin-midfi.mp3' },
  original,
];

export function useJukebox(track: Readonly<Ref<HTMLAudioElement | null>>) {
  const selected = shallowRef(original);
  const state = ref<'ready' | 'tuning' | 'playing' | 'paused' | 'error'>('ready');
  const message = ref('');
  const live = computed(() => selected.value !== original);
  const active = computed(() => state.value === 'playing' || state.value === 'tuning');
  const volume = ref(0.7);
  let timeout: ReturnType<typeof setTimeout>;
  let request = 0;

  // Release the live connection on stop. Keep the local track's playback position.
  function stop() {
    request++;
    clearTimeout(timeout);
    const audio = track.value;
    state.value = 'paused';
    if (!audio) return;
    audio.pause();
    if (live.value || audio.error) {
      audio.removeAttribute('src');
      audio.load();
    }
  }

  function unavailable() {
    if (!active.value) return;
    if (live.value) {
      void play(original, `${selected.value.name} is unavailable. Switched to After Hours.`);
    } else {
      stop();
      state.value = 'error';
      message.value = 'Couldn’t load the track. Press play to retry.';
    }
  }

  function waitForAudio() {
    if (!active.value) return;
    state.value = 'tuning';
    clearTimeout(timeout);
    timeout = setTimeout(unavailable, 10000);
  }

  function onPlaying() {
    if (!active.value || track.value?.paused) return;
    clearTimeout(timeout);
    state.value = 'playing';
  }

  async function play(preset: typeof original, notice = '') {
    const audio = track.value;
    if (!audio) return;
    stop();
    const id = request;
    selected.value = preset;
    message.value = notice;
    audio.loop = !live.value;
    if (audio.getAttribute('src') !== preset.url) audio.src = preset.url;
    audio.volume = volume.value;
    state.value = 'tuning';
    waitForAudio();
    try {
      await audio.play();
    } catch (error) {
      // A newer selection or a stop can interrupt the pending play promise.
      if (id !== request) return;
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        stop();
        message.value = 'Press play to start listening.';
      } else {
        unavailable();
      }
    }
  }

  function select(preset: typeof original) {
    if (preset === selected.value && active.value) {
      stop();
      message.value = '';
    } else {
      void play(preset);
    }
  }

  function step(direction: -1 | 1) {
    const index = presets.indexOf(selected.value);
    void play(presets[(index + direction + presets.length) % presets.length]!);
  }

  function onPause() {
    const audio = track.value;
    if (!audio?.paused || !active.value || audio.error || audio.ended) return;
    // Some WebKit builds pause at zero while seeking back to the start of a loop.
    if (audio.loop && audio.currentTime === 0 && audio.played.length && audio.played.end(audio.played.length - 1) >= audio.duration) return;
    stop();
  }

  function onSeeked() {
    const audio = track.value;
    if (active.value && audio?.loop && audio.paused && audio.currentTime === 0) void play(original);
  }

  watch(volume, (value) => {
    if (track.value) track.value.volume = value;
  });
  watch(message, (notice, _, onCleanup) => {
    if (!notice) return;
    const timer = setTimeout(() => {
      message.value = '';
    }, 6000);
    onCleanup(() => clearTimeout(timer));
  });
  onBeforeUnmount(stop);

  return { presets, original, selected, active, state, live, message, volume, select, step, onPlaying, onPause, onSeeked, waitForAudio, unavailable };
}
