const YouTube = require("youtube-sr").default;
YouTube.getPlaylist("PLA3GkZPtsafY62QhQ030p85HAer0pFDdr")
    .then(x => console.log(x.videos.length, x.videos[0].title))
    .catch(console.error);
