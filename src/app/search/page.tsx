import { searchYouTube } from '@/app/actions';
import Link from 'next/link';

export default async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams;
  const query = q || '';

  let videos: any[] = [];
  if (query) {
    videos = await searchYouTube(query);
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header / Search Bar */}
        <header className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-white/10">
          <Link href="/" className="text-3xl font-bold tracking-tight hover:text-white/80 transition-colors">
            FOCUS
          </Link>
          <form action="/search" className="flex-1 max-w-2xl relative">
            <input
              type="text"
              name="q"
              defaultValue={query}
              className="w-full px-6 py-3 text-lg bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all"
              placeholder="Search..."
            />
          </form>
        </header>

        {query && videos.length === 0 && (
          <div className="text-center py-32 text-white/40 text-lg font-light">
            No results found for "{query}". Try a different search.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {videos.map((item) => (
            <Link 
              href={`/watch?${item.type === 'list' ? 'list' : 'v'}=${item.id}`} 
              key={`${item.type}-${item.id}`}
              className="group flex flex-col gap-4 relative"
            >
              <div className="aspect-video w-full relative overflow-hidden rounded-xl bg-white/5 border border-white/10 group-hover:border-white/30 transition-all shadow-lg">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                
                {item.type === 'list' ? (
                  <div className="absolute top-2 right-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-2 py-1 rounded shadow flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"></path></svg>
                    PLAYLIST ({item.videoCount})
                  </div>
                ) : (
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-2 py-1 rounded">
                    {item.timestamp}
                  </div>
                )}
              </div>
              <div className="flex flex-col flex-1 px-1">
                <h3 className="font-medium text-white/90 line-clamp-2 leading-relaxed group-hover:text-white transition-colors">{item.title}</h3>
                <div className="mt-2 flex items-center justify-between text-xs text-white/50">
                  <p>{item.author}</p>
                  {item.type === 'video' && item.views != null && (
                    <p>{item.views.toLocaleString('en-US')} views</p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}
