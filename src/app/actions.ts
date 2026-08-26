"use server"

export async function searchYouTube(query: string) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    console.error("YOUTUBE_API_KEY is missing");
    return [];
  }

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=16&q=${encodeURIComponent(query)}&type=video,playlist&key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    
    const data = await res.json();
    
    if (!data.items) {
      console.error("YouTube API error:", data);
      return [];
    }

    return data.items.map((item: any) => {
      const isList = item.id.kind === 'youtube#playlist';
      return {
        type: isList ? 'list' : 'video',
        id: isList ? item.id.playlistId : item.id.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
        author: item.snippet.channelTitle,
        views: null, // YouTube Search API doesn't return views in the snippet
        timestamp: 'YouTube',
        videoCount: isList ? 'Playlist' : null
      };
    }).filter((item: any) => item.id); // Ensure we have an ID

  } catch (e) {
    console.error(e);
    return [];
  }
}
