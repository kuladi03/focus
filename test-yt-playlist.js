const ytSearch = require('yt-search');
ytSearch({ listId: 'PLA3GkZPtsafY62QhQ030p85HAer0pFDdr' }).then(r => {
  console.log('Title:', r.title);
  console.log('Total videos:', r.videos.length);
  console.log('First video:', r.videos[0].title, r.videos[0].videoId);
});
