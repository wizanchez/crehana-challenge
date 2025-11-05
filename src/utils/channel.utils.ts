export const wizGetChannelRandom = (strings: string[]) => {
  let remaining = [...strings]; // copia del array

  return function pick() {
    if (remaining.length === 0) {
      remaining = [...strings];
    }

    const index = Math.floor(Math.random() * remaining.length);
    const item = remaining[index];

    remaining.splice(index, 1);

    return item;
  };
};

const listChannels = [
  'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  'https://test-streams.mux.dev/test_001/stream.m3u8',
  'https://test-streams.mux.dev/dai-discontinuity-deltatre/manifest.m3u8',
  'https://test-streams.mux.dev/issue666/playlists/cisq0gim60007xzvi505emlxx.m3u8',
  'https://test-streams.mux.dev/pts_shift/master.m3u8',
  'https://test-streams.mux.dev/tos_ismc/main.m3u8',
];

export const wizGetOneChannelRandom = () => {
  const picker = wizGetChannelRandom(listChannels);
  return picker();
};
