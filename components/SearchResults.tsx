
import React from 'react';
import { YouTubeVideo } from '../types';
import SparklesIcon from './icons/SparklesIcon';
import { useLanguage } from '../lib/i18n';

interface SearchResultsProps {
    results: YouTubeVideo[];
    selectedVideos: YouTubeVideo[];
    setSelectedVideos: React.Dispatch<React.SetStateAction<YouTubeVideo[]>>;
    onBenchmark: () => void;
}

const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
};

const SearchResults: React.FC<SearchResultsProps> = ({ results, selectedVideos, setSelectedVideos, onBenchmark }) => {
    const { t } = useLanguage();

    const handleSelectVideo = (video: YouTubeVideo) => {
        setSelectedVideos(prev =>
            prev.find(v => v.id === video.id)
                ? prev.filter(v => v.id !== video.id)
                : [...prev, video]
        );
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2 text-center">{t('searchResults_title')}</h2>
            <p className="text-slate-400 mb-8 text-center">{t('searchResults_description')}</p>
            
            <div className="space-y-4">
                {results.map((video) => (
                    <div
                        key={video.id}
                        className={`p-4 rounded-lg border-2 flex flex-col md:flex-row items-start gap-4 transition-all duration-300 ${
                            selectedVideos.some(v => v.id === video.id) ? 'bg-indigo-900/30 border-indigo-500' : 'bg-slate-800 border-slate-700'
                        }`}
                    >
                        <div className="flex items-center w-full md:w-auto">
                           <input
                                type="checkbox"
                                checked={selectedVideos.some(v => v.id === video.id)}
                                onChange={() => handleSelectVideo(video)}
                                className="w-5 h-5 rounded-sm bg-slate-900 border-slate-600 text-indigo-600 focus:ring-indigo-500 cursor-pointer mr-4"
                            />
                            <div className="flex-shrink-0 relative">
                               <img src={video.thumbnailUrl} alt={video.title} className="w-48 h-auto rounded-md aspect-video object-cover" />
                               <span className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">{video.duration}</span>
                            </div>
                        </div>

                        <div className="flex-grow">
                            <h3 className="font-bold text-lg text-slate-100">{video.title}</h3>
                            <p className="text-sm text-slate-400">{video.channelTitle}</p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-2 text-slate-300">
                                <span>{t('searchResults_views')} <span className="font-semibold text-white">{formatNumber(video.viewCount)}</span></span>
                                <span>{t('searchResults_likes')} <span className="font-semibold text-white">{formatNumber(video.likeCount)}</span></span>
                                <span>{t('searchResults_subscribers')} <span className="font-semibold text-white">{formatNumber(video.subscriberCount)}</span></span>
                            </div>
                        </div>
                        
                        <div className="w-full md:w-auto text-center md:text-right mt-4 md:mt-0 ml-0 md:ml-4">
                            <div className="text-sm text-indigo-400">{t('searchResults_ai_score')}</div>
                            <div className="text-3xl font-bold">{video.score}</div>
                            <div className="text-xs text-slate-500">{t('searchResults_rank')} #{video.rank}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-end">
                <button
                    onClick={onBenchmark}
                    disabled={selectedVideos.length === 0}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 transition-colors font-bold py-3 px-8 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <SparklesIcon className="w-5 h-5" />
                    {t('searchResults_benchmark_button', { count: selectedVideos.length })}
                </button>
            </div>
        </div>
    );
};

export default SearchResults;