import React, { useState, useRef, useEffect } from 'react';
import YouTubeIcon from './icons/YouTubeIcon';
import SparklesIcon from './icons/SparklesIcon';
import SettingsIcon from './icons/SettingsIcon';
import GlobeIcon from './icons/GlobeIcon';
import { useLanguage } from '../lib/i18n';


interface HeaderProps {
    onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings }) => {
    const { t, locale, setLocale } = useLanguage();
    const [isLangOpen, setIsLangOpen] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(event.target as Node)) {
                setIsLangOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    
    const languages = [
        { code: 'en', name: 'English' },
        { code: 'ko', name: '한국어' },
        { code: 'es', name: 'Español' },
        { code: 'ja', name: '日本語' },
        { code: 'zh', name: '中文' },
        { code: 'id', name: 'Bahasa Indonesia' },
    ];

    return (
        <header className="relative text-center">
             <div className="absolute top-0 right-0 flex items-center gap-2">
                <div className="relative" ref={langRef}>
                    <button
                        onClick={() => setIsLangOpen(prev => !prev)}
                        className="p-2 text-slate-400 hover:text-white transition-colors"
                        aria-label={t('language_aria')}
                    >
                        <GlobeIcon className="w-6 h-6" />
                    </button>
                    {isLangOpen && (
                        <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-md shadow-lg z-10 animate-fade-in">
                            {languages.map(lang => (
                               <button 
                                    key={lang.code}
                                    onClick={() => { setLocale(lang.code as any); setIsLangOpen(false); }} 
                                    className={`block w-full text-left px-4 py-2 text-sm ${locale === lang.code ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
                                >
                                    {lang.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <button
                    onClick={onOpenSettings}
                    className="p-2 text-slate-400 hover:text-white transition-colors"
                    aria-label={t('settings_aria')}
                >
                    <SettingsIcon className="w-6 h-6" />
                </button>
             </div>

            <div className="flex items-center justify-center gap-4 mb-2">
                <YouTubeIcon className="w-16 h-16 text-red-500" />
                <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-600 text-transparent bg-clip-text">
                    {t('header_title')}
                </h1>
                <SparklesIcon className="w-12 h-12 text-yellow-400" />
            </div>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                {t('header_description')}
            </p>
        </header>
    );
};

export default Header;