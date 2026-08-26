const ytpl = require('ytpl');
ytpl('PLA3GkZPtsafY62QhQ030p85HAer0pFDdr').then(r => {
  console.log('Total videos:', r.items.length);
  console.log('First video:', r.items[0].title);
}).catch(e => console.error(e));
