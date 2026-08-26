async function run() {
  const res = await fetch('https://www.youtube.com/playlist?list=PLA3GkZPtsafY62QhQ030p85HAer0pFDdr');
  const text = await res.text();
  const matches = [...text.matchAll(/"videoId":"([^"]+)".*?"title":\{"runs":\[\{"text":"([^"]+)"\}\]/g)];
  
  // YouTube HTML contains many duplicates of the same video data
  const unique = [];
  const seen = new Set();
  for (const m of matches) {
    if (!seen.has(m[1])) {
      seen.add(m[1]);
      unique.push({ id: m[1], title: m[2] });
    }
  }
  console.log('Found:', unique.length);
  console.log(unique.slice(0, 3));
}
run();
