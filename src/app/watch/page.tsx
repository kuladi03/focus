import Link from 'next/link';
import { notFound } from 'next/navigation';
import BackButton from '@/components/BackButton';
import StudyPlayer from '@/components/StudyPlayer';

async function getPlaylistItems(playlistId: string) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return [];
  
  try {
    const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&key=${apiKey}`, { next: { revalidate: 3600 } });
    const data = await res.json();
    if (!data.items) return [];
    
    return data.items.map((item: any) => ({
      id: item.snippet.resourceId.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
      channel: item.snippet.videoOwnerChannelTitle,
    })).filter((item: any) => item.title !== 'Private video' && item.title !== 'Deleted video');
  } catch (error) {
    console.error("Failed to fetch playlist items", error);
    return [];
  }
}

export default async function WatchPage({
  searchParams,
}: {
  searchParams: Promise<{ v?: string, list?: string }>
}) {
  const { v: videoId, list: listId } = await searchParams;

  if (!videoId && !listId) {
    return notFound();
  }

  // Fetch playlist items if it's a playlist
  const playlistItems = listId ? await getPlaylistItems(listId) : [];

  // If there's no specific video selected but a playlist is, default to the first video
  const activeVideoId = videoId || (playlistItems.length > 0 ? playlistItems[0].id : null);
  
  if (!activeVideoId) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col">
      {/* Sleek Minimal Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <Link href="/" className="text-xl font-bold tracking-tight text-white/90 hover:text-white transition-colors">
          FOCUS
        </Link>
        <Link href="/" className="text-sm font-medium text-white/50 hover:text-white/90 transition-colors bg-white/5 px-4 py-2 rounded-full">
          New Search
        </Link>
      </header>

      {/* Immersive Player Area */}
      <div className="flex flex-col items-center p-4 md:p-8 relative w-full">
        <div className="w-full max-w-[1400px] mx-auto mb-16">
          <BackButton />
          
          <StudyPlayer videoId={activeVideoId} listId={listId} />
        </div>

        {/* Custom Playlist Grid */}
        {playlistItems.length > 0 && (
          <div className="w-full max-w-[1400px] mx-auto pb-24">
            <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4">Playlist Videos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {playlistItems.map((item: any, index: number) => {
                const isActive = item.id === activeVideoId;
                return (
                  <Link 
                    href={`/watch?v=${item.id}&list=${listId}`}
                    key={item.id}
                    className={`group flex flex-col gap-3 relative rounded-xl p-3 transition-all ${
                      isActive ? 'bg-white/10 ring-1 ring-white/30' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="aspect-video w-full relative overflow-hidden rounded-lg bg-white/5">
                      {item.thumbnail && (
                        <img src={item.thumbnail} alt={item.title} className={`w-full h-full object-cover transition-transform duration-500 ${isActive ? '' : 'group-hover:scale-105'}`} />
                      )}
                      <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                        {index + 1}
                      </div>
                      {isActive && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            NOW PLAYING
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col flex-1 px-1">
                      <h3 className={`font-medium line-clamp-2 leading-relaxed text-sm ${isActive ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
