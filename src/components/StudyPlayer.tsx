"use client";

import { useState, useEffect, useRef } from "react";
import YouTube, { YouTubePlayer } from "react-youtube";

export default function StudyPlayer({ videoId, listId }: { videoId: string, listId?: string }) {
  const [player, setPlayer] = useState<YouTubePlayer | null>(null);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load notes from localStorage based on videoId (so notes are per-video)
  useEffect(() => {
    const saved = localStorage.getItem(`focus-notes-${videoId}`);
    if (saved) setNotes(saved);
  }, [videoId]);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem(`focus-notes-${videoId}`, notes);
  }, [notes, videoId]);

  const insertTimestamp = () => {
    if (!player) return;
    
    const time = Math.floor(player.getCurrentTime() || 0);
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    const formattedTime = `[${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}]`;
    
    const newNotes = notes ? `${notes}\n${formattedTime} ` : `${formattedTime} `;
    setNotes(newNotes);
    
    // Focus the textarea and put cursor at the end
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newNotes.length, newNotes.length);
      }
    }, 0);
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      rel: 0,
      modestbranding: 1,
      ...(listId && { listType: 'playlist', list: listId }),
    },
  };

  return (
    <div className="w-full flex flex-col xl:flex-row gap-6 relative transition-all duration-500">
      
      {/* Video Container */}
      <div className={`flex-1 transition-all duration-500 ${isNotesOpen ? 'xl:w-2/3' : 'w-full'}`}>
        <div className="aspect-video w-full bg-black rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10 relative group">
          <YouTube 
            videoId={videoId} 
            opts={opts} 
            onReady={(e) => setPlayer(e.target)} 
            className="w-full h-full absolute inset-0"
            iframeClassName="w-full h-full"
          />
        </div>
        
        {/* Toolbar */}
        <div className="mt-6 flex justify-between items-center text-white/40 text-sm px-2">
          <p>Study Mode Activated</p>
          <button 
            onClick={() => setIsNotesOpen(!isNotesOpen)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors border ${isNotesOpen ? 'bg-white text-black border-white' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'}`}
          >
            {isNotesOpen ? 'Close Scratchpad' : '📝 Open Scratchpad'}
          </button>
        </div>
      </div>

      {/* Timestamped Notes Scratchpad */}
      {isNotesOpen && (
        <div className="w-full xl:w-1/3 xl:min-w-[400px] h-[500px] xl:h-auto flex flex-col bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden animate-in slide-in-from-right-8 fade-in duration-500">
          <div className="p-4 border-b border-white/10 bg-black/50 flex items-center justify-between">
            <h3 className="font-bold text-white tracking-wide">Scratchpad</h3>
            <button 
              onClick={insertTimestamp}
              disabled={!player}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600/20 text-blue-400 hover:bg-blue-600/40 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Insert Timestamp
            </button>
          </div>
          
          <textarea
            ref={textareaRef}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Take your notes here... Click 'Insert Timestamp' to mark important moments in the video."
            className="flex-1 w-full bg-transparent resize-none p-6 text-white/90 placeholder:text-white/30 focus:outline-none focus:ring-inset focus:ring-2 focus:ring-white/10 leading-relaxed font-mono text-sm"
          />
        </div>
      )}
    </div>
  );
}
