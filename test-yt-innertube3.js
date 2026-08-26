const { Innertube } = require('youtubei.js');
async function run() {
  const yt = await Innertube.create();
  const playlist = await yt.getPlaylist('PLA3GkZPtsafY62QhQ030p85HAer0pFDdr');
  const item = playlist.items[0];
  console.log(JSON.stringify(item.metadata, null, 2));
}
run();
