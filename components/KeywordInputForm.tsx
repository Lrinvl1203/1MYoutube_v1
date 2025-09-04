
import React, { useState } from 'react';
import SearchIcon from './icons/SearchIcon';
import { useLanguage } from '../lib/i18n';

interface KeywordInputFormProps {
    onSearch: (keywords: string[], maxResults: number) => void;
}

const KeywordInputForm: React.FC<KeywordInputFormProps> = ({ onSearch }) => {
    const [keyword, setKeyword] = useState<string>('');
    const [maxResults, setMaxResults] = useState<number>(10);
    const { t } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (keyword.trim()) {
            onSearch([keyword.trim()], maxResults);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2 text-center">{t('keywordInput_title')}</h2>
            <p className="text-slate-400 mb-8 text-center">{t('keywordInput_description')}</p>
            <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl mx-auto">
                <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder={t('keywordInput_placeholder')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    required
                />
                 <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                    <div className="flex items-center gap-2">
                        <label htmlFor="maxResults" className="text-slate-400 whitespace-nowrap">{t('urlInput_max_results')}</label>
                        <select
                            id="maxResults"
                            value={maxResults}
                            onChange={(e) => setMaxResults(Number(e.target.value))}
                            className="bg-slate-900 border border-slate-700 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={30}>30</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 transition-colors font-bold py-3 px-6 rounded-lg disabled:opacity-50"
                        disabled={!keyword.trim()}
                    >
                        <SearchIcon className="w-5 h-5" />
                        {t('keywordInput_submit')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default KeywordInputForm;