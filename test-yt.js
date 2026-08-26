const ytSearch = require('yt-search');
ytSearch('java tutorial playlist').then(r => {
  console.log(r.lists.slice(0, 2));
});
