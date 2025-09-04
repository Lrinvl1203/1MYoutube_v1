
import React, { useState, useCallback, useEffect } from 'react';
import { AppState, InputType, YouTubeVideo, ConsultingReport } from './types';
import { searchSimilarVideos } from './services/youtubeService';
import { generateConsultingReport, generateThumbnail } from './services/geminiService';

import Header from './components/Header';
import InputSelector from './components/InputSelector';
import UrlInputForm from './components/UrlInputForm';
import KeywordInputForm from './components/KeywordInputForm';
import SearchResults from './components/SearchResults';
import ConsultingResult from './components/ConsultingResult';
import Spinner from './components/Spinner';
import SettingsModal from './components/SettingsModal';
import { useLanguage } from './lib/i18n';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>(AppState.SELECT_TYPE);
    const [inputType, setInputType] = useState<InputType | null>(null);
    const [userInputs, setUserInputs] = useState<string[]>([]);
    const [searchResults, setSearchResults] = useState<YouTubeVideo[]>([]);
    const [selectedVideos, setSelectedVideos] = useState<YouTubeVideo[]>([]);
    const [consultingReport, setConsultingReport] = useState<ConsultingReport | null>(null);
    const [generatedThumbnailUrl, setGeneratedThumbnailUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
    const [youtubeApiKey, setYoutubeApiKey] = useState<string>('');
    const { t, locale } = useLanguage();

    useEffect(() => {
        const storedApiKey = localStorage.getItem('youtubeApiKey');
        if (storedApiKey) {
            setYoutubeApiKey(storedApiKey);
        }
    }, []);

    const handleTypeSelect = (type: InputType) => {
        setInputType(type);
        setAppState(AppState.INPUT);
    };

    const handleSearch = useCallback(async (inputs: string[], maxResults: number) => {
        setAppState(AppState.SEARCHING);
        setError(null);
        setUserInputs(inputs);

        try {
            const results = await searchSimilarVideos(inputs[0], maxResults, youtubeApiKey);
            setSearchResults(results);
            setAppState(AppState.SHOW_RESULTS);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : t('error_unknown');
            setError(t('error_video_search', { message: errorMessage }));
            setAppState(AppState.INPUT);
            console.error(err);
        }
    }, [youtubeApiKey, t]);

    const handleBenchmark = useCallback(async () => {
        if (!inputType || selectedVideos.length === 0) {
            setError(t('error_select_one_video'));
            return;
        }
        
        setAppState(AppState.CONSULTING);
        setError(null);

        try {
            const report = await generateConsultingReport(inputType, userInputs, selectedVideos, locale);
            setConsultingReport(report);
            
            if (report.thumbnailSuggestion) {
                const imageUrl = await generateThumbnail(report.thumbnailSuggestion);
                setGeneratedThumbnailUrl(imageUrl);
            }
        } catch (err) {
            setError(t('error_report_generation'));
            console.error(err);
        } finally {
            setAppState(AppState.SHOW_CONSULTING);
        }
    }, [inputType, userInputs, selectedVideos, locale, t]);
    
    const handleReset = () => {
        setAppState(AppState.SELECT_TYPE);
        setInputType(null);
        setUserInputs([]);
        setSearchResults([]);
        setSelectedVideos([]);
        setConsultingReport(null);
        setGeneratedThumbnailUrl(null);
        setError(null);
    };

    const handleSaveApiKey = (key: string) => {
        const trimmedKey = key.trim();
        setYoutubeApiKey(trimmedKey);
        localStorage.setItem('youtubeApiKey', trimmedKey);
        setIsSettingsOpen(false);
    };

    const renderContent = () => {
        switch (appState) {
            case AppState.SELECT_TYPE:
                return <InputSelector onSelect={handleTypeSelect} />;
            case AppState.INPUT:
                if (inputType === InputType.KEYWORD) {
                    return <KeywordInputForm onSearch={handleSearch} />;
                }
                return <UrlInputForm inputType={inputType} onSearch={handleSearch} />;
            case AppState.SEARCHING:
                return <Spinner message={t('spinner_searching')} />;
            case AppState.SHOW_RESULTS:
                return <SearchResults
                    results={searchResults}
                    onBenchmark={handleBenchmark}
                    selectedVideos={selectedVideos}
                    setSelectedVideos={setSelectedVideos}
                />;
            case AppState.CONSULTING:
                 return <Spinner message={t('spinner_consulting')} />;
            case AppState.SHOW_CONSULTING:
                return consultingReport && <ConsultingResult
                    report={consultingReport}
                    thumbnailUrl={generatedThumbnailUrl}
                    onReset={handleReset}
                />;
            default:
                return <InputSelector onSelect={handleTypeSelect} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-gray-200 font-sans p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <Header onOpenSettings={() => setIsSettingsOpen(true)} />
                <main className="mt-8 bg-slate-800/50 rounded-2xl p-6 md:p-10 shadow-2xl shadow-slate-950/50 border border-slate-700">
                    {error && <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg mb-6 text-center">{error}</div>}
                    {renderContent()}
                </main>
                 <footer className="text-center mt-12 text-slate-500 text-sm">
                    <p>{t('footer_text')}</p>
                </footer>
            </div>
             {isSettingsOpen && (
                <SettingsModal
                    currentApiKey={youtubeApiKey}
                    onSave={handleSaveApiKey}
                    onClose={() => setIsSettingsOpen(false)}
                />
            )}
        </div>
    );
};

export default App;