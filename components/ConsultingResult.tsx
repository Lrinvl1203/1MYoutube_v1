
import React from 'react';
import { ConsultingReport } from '../types';
import { useLanguage } from '../lib/i18n';

interface ConsultingResultProps {
    report: ConsultingReport;
    thumbnailUrl: string | null;
    onReset: () => void;
}

const ResultCard: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
    <div className={`bg-slate-800/70 border border-slate-700 p-6 rounded-lg ${className}`}>
        <h3 className="text-xl font-bold text-indigo-400 mb-4">{title}</h3>
        {children}
    </div>
);

const ConsultingResult: React.FC<ConsultingResultProps> = ({ report, thumbnailUrl, onReset }) => {
    const { t } = useLanguage();
    const proPrefix = t('consultingResult_pro_prefix');
    const conPrefix = t('consultingResult_con_prefix');

    const renderProsCons = (items: string[]) => (
        <ul className="space-y-1 list-inside">
            {items.map((item, index) => {
                 const isPro = item.startsWith(proPrefix);
                 return (
                     <li key={index} className="flex items-start">
                        <span className={isPro ? "text-green-400 mr-2" : "text-red-400 mr-2"}>
                            {isPro ? '✓' : '✗'}
                        </span>
                        <span className="text-slate-300">{item.replace(new RegExp(`^(${proPrefix}|${conPrefix})\\s*`), '')}</span>
                    </li>
                 );
            })}
        </ul>
    );
    
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold mb-2">{t('consultingResult_title')}</h2>
                <p className="text-slate-400 max-w-3xl mx-auto">{report.summary}</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {report.userInputAnalysis && (
                         <ResultCard title={t('consultingResult_my_video_analysis')}>
                             <h4 className="font-semibold text-lg mb-2">{report.userInputAnalysis.title} ({t('consultingResult_ai_score', { score: report.userInputAnalysis.score })})</h4>
                             {renderProsCons([...report.userInputAnalysis.pros, ...report.userInputAnalysis.cons])}
                         </ResultCard>
                    )}
                    
                    <ResultCard title={t('consultingResult_benchmark_analysis')}>
                        <div className="space-y-6">
                            {report.benchmarkAnalysis.map((item, index) => (
                                <div key={index}>
                                    <h4 className="font-semibold text-lg mb-2">{item.videoTitle} ({t('consultingResult_ai_score', { score: item.score })})</h4>
                                    {renderProsCons([...item.pros, ...item.cons])}
                                </div>
                            ))}
                        </div>
                    </ResultCard>

                     <ResultCard title={t('consultingResult_improvements')}>
                        <div className="space-y-4 text-slate-300 prose prose-invert prose-p:my-1 prose-ul:my-1">
                           <p><strong className="text-slate-100">{t('consultingResult_suggestion_title')}</strong> {report.improvementSuggestions.title}</p>
                           <p><strong className="text-slate-100">{t('consultingResult_suggestion_description')}</strong> {report.improvementSuggestions.description}</p>
                           <p><strong className="text-slate-100">{t('consultingResult_suggestion_script')}</strong> {report.improvementSuggestions.script}</p>
                           <p><strong className="text-slate-100">{t('consultingResult_suggestion_content')}</strong> {report.improvementSuggestions.contentStrategy}</p>
                           <p><strong className="text-slate-100">{t('consultingResult_suggestion_technical')}</strong> {report.improvementSuggestions.technicalAspects}</p>
                           <p><strong className="text-slate-100">{t('consultingResult_suggestion_other')}</strong> {report.improvementSuggestions.other}</p>
                        </div>
                    </ResultCard>
                </div>
                <div className="space-y-8">
                     <ResultCard title={t('consultingResult_thumbnail_title')}>
                        {thumbnailUrl ? (
                             <img src={thumbnailUrl} alt="AI Generated Thumbnail" className="w-full rounded-md aspect-video object-cover" />
                        ) : (
                            <div className="w-full aspect-video bg-slate-700 animate-pulse rounded-md flex items-center justify-center">
                                <p className="text-slate-400">{t('consultingResult_thumbnail_generating')}</p>
                            </div>
                        )}
                        <p className="text-sm text-slate-400 mt-3">{report.thumbnailSuggestion}</p>
                    </ResultCard>
                     <ResultCard title={t('consultingResult_recommended_titles')}>
                        <ul className="space-y-2 list-disc list-inside text-slate-300">
                             {report.suggestedTitles.map((title, i) => <li key={i}>{title}</li>)}
                        </ul>
                    </ResultCard>
                </div>
            </div>

            {report.fullScript && (
                 <ResultCard title={t('consultingResult_full_script')}>
                     <pre className="whitespace-pre-wrap font-sans text-slate-300 bg-slate-900/50 p-4 rounded-md text-sm">{report.fullScript}</pre>
                 </ResultCard>
            )}

            <div className="text-center pt-8">
                <button
                    onClick={onReset}
                    className="bg-slate-700 hover:bg-slate-600 transition-colors font-bold py-3 px-8 rounded-lg"
                >
                    {t('consultingResult_new_consulting')}
                </button>
            </div>
        </div>
    );
};

export default ConsultingResult;