
import React from 'react';
import { InputType } from '../types';
import { useLanguage } from '../lib/i18n';

interface InputSelectorProps {
    onSelect: (type: InputType) => void;
}

const InputSelector: React.FC<InputSelectorProps> = ({ onSelect }) => {
    const { t } = useLanguage();

    const options = [
        { type: InputType.REFERENCE_VIDEO, title: t('selector_option_reference_title'), description: t('selector_option_reference_desc') },
        { type: InputType.MY_VIDEO, title: t('selector_option_my_video_title'), description: t('selector_option_my_video_desc') },
        { type: InputType.KEYWORD, title: t('selector_option_keyword_title'), description: t('selector_option_keyword_desc') },
    ];

    return (
        <div className="text-center">
            <h2 className="text-2xl font-bold mb-2 text-slate-100">{t('selector_title')}</h2>
            <p className="text-slate-400 mb-8">{t('selector_description')}</p>
            <div className="grid md:grid-cols-3 gap-6">
                {options.map((option) => (
                    <button
                        key={option.type}
                        onClick={() => onSelect(option.type)}
                        className="bg-slate-800 p-8 rounded-lg border border-slate-700 hover:border-indigo-500 hover:bg-slate-700/50 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <h3 className="text-xl font-semibold text-indigo-400">{option.title}</h3>
                        <p className="mt-2 text-slate-400">{option.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default InputSelector;