
import React, { useState } from 'react';
import { InputType } from '../types';
import SearchIcon from './icons/SearchIcon';
import { useLanguage } from '../lib/i18n';

interface UrlInputFormProps {
    inputType: InputType | null;
    onSearch: (urls: string[], maxResults: number) => void;
}

const UrlInputForm: React.FC<UrlInputFormProps> = ({ inputType, onSearch }) => {
    const [urls, setUrls] = useState<string[]>(['']);
    const [maxResults, setMaxResults] = useState<number>(10);
    const { t } = useLanguage();

    const handleUrlChange = (index: number, value: string) => {
        const newUrls = [...urls];
        newUrls[index] = value;
        setUrls(newUrls);
    };

    const addUrlInput = () => {
        setUrls([...urls, '']);
    };

    const removeUrlInput = (index: number) => {
        const newUrls = urls.filter((_, i) => i !== index);
        setUrls(newUrls);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validUrls = urls.filter(url => url.trim() !== '');
        if (validUrls.length > 0) {
            onSearch(validUrls, maxResults);
        }
    };
    
    const translatedInputType = inputType ? t(`inputType_${inputType}` as any) : '';

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2 text-center">{t('urlInput_title', { type: translatedInputType })}</h2>
            <p className="text-slate-400 mb-8 text-center">{t('urlInput_description')}</p>
            <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl mx-auto">
                {urls.map((url, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => handleUrlChange(index, e.target.value)}
                            placeholder={t('urlInput_placeholder')}
                            className="w-full bg-slate-900 border border-slate-700 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                        {urls.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeUrlInput(index)}
                                className="text-slate-400 hover:text-red-400 transition-colors p-2"
                            >
                                &times;
                            </button>
                        )}
                    </div>
                ))}
                
                <div className="flex justify-start">
                  <button
                      type="button"
                      onClick={addUrlInput}
                      className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                      {t('urlInput_add_url')}
                  </button>
                </div>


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
                        disabled={urls.every(url => url.trim() === '')}
                    >
                        <SearchIcon className="w-5 h-5" />
                        {t('urlInput_submit')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UrlInputForm;