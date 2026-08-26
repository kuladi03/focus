const { Innertube } = require('youtubei.js');
async function run() {
  const yt = await Innertube.create();
  const playlist = await yt.getPlaylist('PLA3GkZPtsafY62QhQ030p85HAer0pFDdr');
  console.log(JSON.stringify(playlist.items[0], null, 2));
}
run();
