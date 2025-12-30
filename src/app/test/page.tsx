'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSituations } from '@/lib/data';
import { Answer } from '@/lib/types';
import SituationCard from '@/components/Test/SituationCard';
import { useLanguage } from '@/context/LanguageContext';

export default function TestPage() {
    const router = useRouter();
    const { language, t } = useLanguage();
    const [currentSituationIndex, setCurrentSituationIndex] = useState(0);
    const [answers, setAnswers] = useState<Answer[]>([]);

    // Get situations based on current language
    const situations = getSituations(language);

    // Load progress from local storage if needed (omitted for simplicity)

    const currentSituation = situations[currentSituationIndex];
    const totalSituations = situations.length;

    const handleAnswer = (questionId: number, value: number) => {
        setAnswers(prev => {
            const existing = prev.findIndex(a => a.questionId === questionId);
            if (existing >= 0) {
                const newAnswers = [...prev];
                newAnswers[existing] = { ...newAnswers[existing], value };
                return newAnswers;
            } else {
                return [...prev, { situationId: currentSituation.id, questionId, value }];
            }
        });
    };

    const handlePrevious = () => {
        if (currentSituationIndex > 0) {
            setCurrentSituationIndex(prev => prev - 1);
            window.scrollTo(0, 0);
        }
    };

    const handleNext = () => {
        if (currentSituationIndex < totalSituations - 1) {
            setCurrentSituationIndex(prev => prev + 1);
            window.scrollTo(0, 0);
        } else {
            finishTest();
        }
    };

    const finishTest = () => {
        // Save answers to localStorage to retrieve in result page
        localStorage.setItem('sl-tdi-answers', JSON.stringify(answers));
        router.push('/result');
    };

    const isCurrentSituationComplete = () => {
        // Check if all 8 questions in current situation have answers
        return currentSituation.questions.every(q =>
            answers.some(a => a.questionId === q.id)
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">{t.test.title}</h1>
                    <span className="text-sm font-medium text-gray-500">
                        {t.test.situation} {currentSituationIndex + 1} {t.test.of} {totalSituations}
                    </span>
                </div>

                <div className="mb-4 w-full bg-gray-200 rounded-full h-2.5">
                    <div
                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${((currentSituationIndex) / totalSituations) * 100}%` }}
                    ></div>
                </div>

                <SituationCard
                    situation={currentSituation}
                    answers={answers}
                    onAnswer={handleAnswer}
                />

                <div className="mt-8 flex justify-between">
                    <button
                        onClick={handlePrevious}
                        disabled={currentSituationIndex === 0}
                        className={`px-6 py-3 rounded-lg font-semibold transition-colors ${currentSituationIndex === 0
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-0' // Hide if first page
                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                            }`}
                    >
                        {t.test.prev}
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={!isCurrentSituationComplete()}
                        className={`px-6 py-3 rounded-lg font-semibold text-white transition-colors ${isCurrentSituationComplete()
                            ? 'bg-blue-600 hover:bg-blue-700 shadow-md'
                            : 'bg-gray-300 cursor-not-allowed'
                            }`}
                    >
                        {currentSituationIndex === totalSituations - 1 ? t.test.finish : t.test.next}
                    </button>
                </div>
            </div>
        </div>
    );
}
