
import React, { useState } from 'react';
import CloseIcon from './icons/CloseIcon';
import { useLanguage } from '../lib/i18n';

interface SettingsModalProps {
    currentApiKey: string;
    onSave: (apiKey: string) => void;
    onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ currentApiKey, onSave, onClose }) => {
    const [apiKey, setApiKey] = useState(currentApiKey);
    const { t } = useLanguage();

    const handleSave = () => {
        onSave(apiKey);
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div 
                className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl w-full max-w-lg p-6 relative animate-fade-in"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
                    aria-label={t('settings_close_aria')}
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
                <h2 className="text-2xl font-bold mb-4">{t('settings_title')}</h2>
                <p className="text-slate-400 mb-6">
                    {t('settings_description')}
                </p>
                <div>
                    <label htmlFor="apiKey" className="block text-sm font-medium text-slate-300 mb-2">
                        {t('settings_api_key_label')}
                    </label>
                    <input
                        id="apiKey"
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="AIzaSy..."
                        className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="flex justify-end gap-4 mt-8">
                    <button
                        onClick={onClose}
                        className="bg-slate-700 hover:bg-slate-600 transition-colors font-semibold py-2 px-4 rounded-md"
                    >
                        {t('settings_cancel')}
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-indigo-600 hover:bg-indigo-700 transition-colors font-semibold py-2 px-4 rounded-md"
                    >
                        {t('settings_save')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;