const { Innertube } = require('youtubei.js');
async function run() {
  const yt = await Innertube.create();
  const playlist = await yt.getPlaylist('PLA3GkZPtsafY62QhQ030p85HAer0pFDdr');
  const item = playlist.items[0];
  console.log(item.title?.text || item.title);
  console.log(item.author?.name || item.author);
  console.log(item.duration?.text || item.duration);
  console.log(item.content_id);
}
run();
