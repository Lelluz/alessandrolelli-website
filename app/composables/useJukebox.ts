const presets = [
  { code: 'A1', name: 'Radio Swiss Jazz', source: 'Jazz & swing', url: 'https://stream.srg-ssr.ch/srgssr/rsj/mp3/128' },
  { code: 'A2', name: 'Swing', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-swing-midfi.mp3' },
  { code: 'A3', name: 'Frank Sinatra', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-franksinatra-midfi.mp3' },
  { code: 'A4', name: 'Dean Martin', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-deanmartin-midfi.mp3' },
  { code: 'B1', name: 'Italiano', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-italiano-midfi.mp3' },
  { code: 'B2', name: 'Michael Bublé', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-michaelbuble-midfi.mp3' },
  { code: 'B3', name: 'Lounge', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-lounge-midfi.mp3' },
  { code: 'B4', name: 'Movies', source: 'Crooner Radio', url: 'https://direct.croonerradio.fr/croonerradio-movies-midfi.mp3' },
] as const;

type Station = (typeof presets)[number];

export function useJukebox(track: Readonly<Ref<HTMLAudioElement | null>>) {
  const selected = shallowRef<Station>(presets[0]);
  const state = ref<'ready' | 'tuning' | 'playing' | 'stopped' | 'error'>('ready');
  const message = ref('');
  const active = computed(() => state.value === 'playing' || state.value === 'tuning');
  const volume = ref(0.7);
  let timeout: ReturnType<typeof setTimeout>;
  let request = 0;

  function stop() {
    request++;
    clearTimeout(timeout);
    const audio = track.value;
    state.value = 'stopped';
    if (!audio?.hasAttribute('src')) return;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function unavailable() {
    if (!active.value) return;
    stop();
    state.value = 'error';
    message.value = `${selected.value.name} is unavailable. Try again or choose another station.`;
  }

  function waitForAudio() {
    if (state.value === 'tuning') return;
    state.value = 'tuning';
    clearTimeout(timeout);
    timeout = setTimeout(unavailable, 10000);
  }

  function onPlaying() {
    if (!active.value || track.value?.paused) return;
    clearTimeout(timeout);
    state.value = 'playing';
  }

  async function play(preset: Station) {
    const audio = track.value;
    if (!audio) return;
    stop();
    const id = request;
    selected.value = preset;
    message.value = '';
    audio.src = preset.url;
    audio.volume = volume.value;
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

  function select(preset: Station) {
    if (preset === selected.value && active.value) {
      stop();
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
    if (active.value && audio?.paused && !audio.error && !audio.ended) stop();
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

  return { presets, selected, active, state, message, volume, select, step, onPlaying, onPause, waitForAudio, unavailable };
}
