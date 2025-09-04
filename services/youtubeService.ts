import { YouTubeVideo } from '../types';

// IMPORTANT: This service will use the YouTube Data API if an API key is provided.
// Otherwise, it will fall back to using mock data for demonstration purposes.
const API_BASE_URL = 'https://www.googleapis.com/youtube/v3';

// --- MOCK DATA AND LOGIC (FALLBACK) ---

const MOCK_VIDEO_DB = [
    { id: 'mock001', title: 'Drawing Challenge with AI in 1 Minute', channelTitle: 'AI Art', viewCount: 2300000, likeCount: 150000, subscriberCount: 120000, description: 'Shows the process of creating amazing artwork in just 1 minute using the latest AI image generation tools.', keywords: ['ai', 'drawing', 'generation', 'challenge'] },
    { id: 'mock002', title: 'Best Python Course for Beginners (Latest 2024)', channelTitle: 'Coding Genius', viewCount: 850000, likeCount: 75000, subscriberCount: 350000, description: 'Master Python from basics to practical examples with this single video.', keywords: ['python', 'coding', 'programming', 'tutorial'] },
    { id: 'mock003', title: '100k Subscriber Q&A! Revealing Everything', channelTitle: 'LifeVlog', viewCount: 150000, likeCount: 25000, subscriberCount: 100000, description: 'Answering your questions! Sharing behind-the-scenes stories of the channel and personal anecdotes.', keywords: ['q&a', 'vlog', 'lifestyle'] },
    { id: 'mock004', title: 'Top 5 Super Simple Dinner Menus in 10 Minutes', channelTitle: 'Cooking Master', viewCount: 3100000, likeCount: 220000, subscriberCount: 800000, description: 'Introducing 5 quick and delicious dinner recipes for busy people.', keywords: ['cooking', 'recipe', 'dinner', 'simple'] },
    { id: 'mock005', title: 'Is This Game Bug for Real? Funniest Gaming Moments Compilation', channelTitle: 'GameFreak', viewCount: 780000, likeCount: 62000, subscriberCount: 250000, description: 'A collection of game bugs and funny moments that will make you laugh nonstop.', keywords: ['gaming', 'bugs', 'funny', 'compilation'] },
    { id: 'mock006', title: '3 Stock Investment Principles That Never Fail', channelTitle: 'MoneyMakingTV', viewCount: 1200000, likeCount: 98000, subscriberCount: 450000, description: 'Learn the most basic yet crucial stock investment principles from the masters.', keywords: ['stocks', 'investment', 'finance', 'money'] },
    { id: 'mock007', title: 'Europe Travel Vlog | A Romantic Week in Paris', channelTitle: 'LetsGoTravel', viewCount: 450000, likeCount: 41000, subscriberCount: 95000, description: 'Capturing a dreamlike week in Paris, from the Eiffel Tower to Montmartre.', keywords: ['travel', 'vlog', 'europe', 'paris'] },
    { id: 'mock008', title: 'Home Workout Routine (Full Body)', channelTitle: 'HealthKeeper', viewCount: 1800000, likeCount: 160000, subscriberCount: 750000, description: 'The best full-body workout routine you can do at home without going to the gym.', keywords: ['home workout', 'exercise', 'diet', 'fitness'] },
    { id: 'mock009', title: 'New iPhone In-Depth Review: Is It Worth Buying?', channelTitle: 'TechReviewer', viewCount: 950000, likeCount: 88000, subscriberCount: 500000, description: 'An honest review of everything about the new iPhone, its pros, and cons.', keywords: ['iphone', 'review', 'tech', 'smartphone'] },
    { id: 'mock010', title: '10 Foods You Should Never Give to Your Cat', channelTitle: 'CatButler', viewCount: 650000, likeCount: 72000, subscriberCount: 180000, description: 'Essential information for cat owners to protect their beloved pet\'s health.', keywords: ['cat', 'pet', 'food', 'warning'] },
];

const calculateScore = (stats: { viewCount: number; likeCount: number; subscriberCount: number; durationMinutes: number }): number => {
    const { viewCount, likeCount, subscriberCount, durationMinutes } = stats;
    const viewToSubRatio = subscriberCount > 0 ? (viewCount / subscriberCount) : (viewCount / 1000);
    const likeToViewRatio = viewCount > 0 ? (likeCount / viewCount) : 0;
    const durationFactor = 1 + (Math.log10(Math.max(1, durationMinutes)) / 2);
    const score = (viewToSubRatio * 0.5) + (likeToViewRatio * 100 * 0.4) + (durationFactor * 0.1);
    return Math.min(100, Math.round(score * 10));
};

const searchWithMockData = async (query: string, maxResults: number): Promise<YouTubeVideo[]> => {
    console.warn("YouTube Data API key not provided or API call failed. Falling back to mock data. For real results, please check your API key and quota in the settings.");
    
    const queryKeywords = query.toLowerCase().split(/\s+/).filter(Boolean);

    let relevantVideos = MOCK_VIDEO_DB.filter(video => {
        const titleAndKeywords = `${video.title.toLowerCase()} ${video.keywords.join(' ')}`;
        return queryKeywords.some(qKey => titleAndKeywords.includes(qKey));
    });

    if (relevantVideos.length === 0) {
        relevantVideos = [...MOCK_VIDEO_DB];
    }
    
    const resultsWithScores = relevantVideos.map(video => {
        const stats = {
            viewCount: video.viewCount,
            likeCount: video.likeCount,
            subscriberCount: video.subscriberCount,
            durationMinutes: 10 + Math.random() * 10,
        };
        return {
            ...video,
            thumbnailUrl: `https://picsum.photos/seed/${video.id}/480/270`,
            duration: `${String(Math.floor(stats.durationMinutes)).padStart(2, '0')}:${String(Math.floor((stats.durationMinutes % 1) * 60)).padStart(2, '0')}`,
            script: 'This is an example script that will be generated by the AI consultant. This video is about...',
            score: calculateScore(stats),
            rank: 0,
        };
    });
    
    const sortedResults = resultsWithScores.sort((a, b) => b.score - a.score);

    return sortedResults.slice(0, maxResults).map((video, index) => ({
        ...video,
        rank: index + 1,
    }));
};


// --- REAL YOUTUBE API LOGIC ---

const parseDuration = (isoDuration: string): { formatted: string; minutes: number } => {
    const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
    const matches = isoDuration.match(regex);

    if (!matches) return { formatted: '00:00', minutes: 0 };

    const hours = parseInt(matches[1] || '0', 10);
    const minutes = parseInt(matches[2] || '0', 10);
    const seconds = parseInt(matches[3] || '0', 10);

    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    const totalMinutes = totalSeconds / 60;
    
    const displayMinutes = Math.floor(totalSeconds / 60);
    const displaySeconds = totalSeconds % 60;

    return {
        formatted: `${String(displayMinutes).padStart(2, '0')}:${String(displaySeconds).padStart(2, '0')}`,
        minutes: totalMinutes,
    };
};

const searchWithRealApi = async (query: string, maxResults: number, apiKey: string): Promise<YouTubeVideo[]> => {
    // 1. Get initial list of video IDs
    const videoIdRegex = /(?:v=|\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = query.match(videoIdRegex);
    // YouTube API's maxResults parameter is capped at 50.
    const apiMaxResults = Math.min(50, maxResults * 2); 
    const searchParams = new URLSearchParams({ key: apiKey, part: 'snippet', type: 'video', maxResults: String(apiMaxResults) });

    if (match && match[1]) {
        searchParams.set('relatedToVideoId', match[1]);
    } else {
        searchParams.set('q', query);
    }
    
    const searchResponse = await fetch(`${API_BASE_URL}/search?${searchParams.toString()}`);
    if (!searchResponse.ok) {
        const errorData = await searchResponse.json().catch(() => ({}));
        const errorMessage = errorData.error?.message || searchResponse.statusText;
        throw new Error(`YouTube Search API Error: ${errorMessage}`);
    }
    const searchData = await searchResponse.json();
    const videoIds = searchData.items?.map((item: any) => item.id.videoId).filter(Boolean) || [];
    if (videoIds.length === 0) return [];

    // 2. Get detailed video statistics
    const videoDetailsParams = new URLSearchParams({ key: apiKey, part: 'snippet,statistics,contentDetails', id: videoIds.join(',') });
    const videoDetailsResponse = await fetch(`${API_BASE_URL}/videos?${videoDetailsParams.toString()}`);
    if (!videoDetailsResponse.ok) {
        const errorData = await videoDetailsResponse.json().catch(() => ({}));
        const errorMessage = errorData.error?.message || videoDetailsResponse.statusText;
        throw new Error(`YouTube Videos API Error: ${errorMessage}`);
    }
    const videoDetailsData = await videoDetailsResponse.json();
    const videosWithStats = videoDetailsData.items || [];

    // 3. Get subscriber counts for all channels
    const channelIds = [...new Set(videosWithStats.map((item: any) => item.snippet.channelId).filter(Boolean))];
    if (channelIds.length === 0) return [];
    
    const channelDetailsParams = new URLSearchParams({ key: apiKey, part: 'statistics', id: channelIds.join(',') });
    const channelDetailsResponse = await fetch(`${API_BASE_URL}/channels?${channelDetailsParams.toString()}`);
    const channelDetailsData = channelDetailsResponse.ok ? await channelDetailsResponse.json() : { items: [] };

    const subscriberMap = new Map<string, number>();
    channelDetailsData.items?.forEach((item: any) => {
        subscriberMap.set(item.id, parseInt(item.statistics.subscriberCount || '0', 10));
    });

    // 4. Combine data, calculate scores
    const resultsWithScores = videosWithStats.map((item: any) => {
        const durationInfo = parseDuration(item.contentDetails?.duration || 'PT0S');
        const stats = {
            viewCount: parseInt(item.statistics?.viewCount || '0', 10),
            likeCount: parseInt(item.statistics?.likeCount || '0', 10),
            subscriberCount: subscriberMap.get(item.snippet.channelId) || 0,
            durationMinutes: durationInfo.minutes,
        };
        return {
            id: item.id,
            title: item.snippet.title,
            thumbnailUrl: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default.url,
            channelTitle: item.snippet.channelTitle,
            viewCount: stats.viewCount,
            likeCount: stats.likeCount,
            subscriberCount: stats.subscriberCount,
            duration: durationInfo.formatted,
            description: item.snippet.description,
            script: '',
            score: calculateScore(stats),
            rank: 0,
        };
    }).filter((v: { viewCount: number; }) => v.viewCount > 1000);

    // 5. Sort by score and assign rank
    const sortedResults = resultsWithScores.sort((a, b) => b.score - a.score);
    return sortedResults.slice(0, maxResults).map((video, index) => ({ ...video, rank: index + 1 }));
};


// --- EXPORTED MASTER FUNCTION ---

/**
 * Searches for YouTube videos. Uses the official YouTube Data API if a key is provided.
 * If the API call fails (e.g., quota exceeded, invalid key), it automatically falls back to a mock data service.
 * @param query A search keyword or a full YouTube video URL.
 * @param maxResults The maximum number of videos to return.
 * @param apiKey The YouTube Data API v3 key.
 * @returns A promise that resolves to an array of scored and ranked YouTubeVideo objects.
 */
export const searchSimilarVideos = async (query: string, maxResults: number, apiKey?: string): Promise<YouTubeVideo[]> => {
    if (apiKey) {
        try {
            // Attempt to use the real API
            return await searchWithRealApi(query, maxResults, apiKey);
        } catch (error) {
            // If the API call fails for any reason, log the error and fall back to mock data
            console.error("An error occurred with the YouTube API. Falling back to mock data.", error);
            return searchWithMockData(query, maxResults);
        }
    } else {
        // If no API key is provided, use mock data directly
        return searchWithMockData(query, maxResults);
    }
};