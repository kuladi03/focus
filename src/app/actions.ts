"use server"

import ytSearch from 'yt-search';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function searchYouTube(query: string) {
  try {
    const r = await ytSearch(query);
    
    // Sort videos by popularity
    const sortedVideos = r.videos.sort((a, b) => (b.views || 0) - (a.views || 0));

    const formattedVideos = sortedVideos.slice(0, 12).map(v => ({
      type: 'video',
      id: v.videoId,
      title: v.title,
      thumbnail: v.thumbnail,
      author: v.author.name,
      views: v.views,
      timestamp: v.timestamp
    }));

    const formattedLists = r.lists.slice(0, 4).map(l => ({
      type: 'list',
      id: l.listId,
      title: l.title,
      thumbnail: l.thumbnail,
      author: l.author.name,
      videoCount: l.videoCount,
    }));

    // Interleave lists and videos
    return [...formattedLists, ...formattedVideos];
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function selectVideo(topicId: string, videoId: string, goalId: string) {
  await prisma.topic.update({
    where: { id: topicId },
    data: { videoId, status: 'IN_PROGRESS' }
  });
  revalidatePath(`/goal/${goalId}/topic/${topicId}`);
  redirect(`/goal/${goalId}/topic/${topicId}`);
}
