'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Answer, ScoreProfile } from '@/lib/types';
import { calculateProfile } from '@/lib/logic';
import PolarAreaChart from '@/components/Result/PolarAreaChart';
import ScoreTable from '@/components/Result/ScoreTable';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function ResultPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [profile, setProfile] = useState<ScoreProfile | null>(null);

    useEffect(() => {
        const savedAnswers = localStorage.getItem('sl-tdi-answers');
        if (!savedAnswers) {
            router.push('/');
            return;
        }

        try {
            const answers: Answer[] = JSON.parse(savedAnswers);
            const result = calculateProfile(answers);
            setProfile(result);
        } catch (e) {
            console.error("Failed to parse answers", e);
            router.push('/');
        }
    }, [router]);

    if (!profile) {
        return <div className="min-h-screen flex items-center justify-center">{t.result.loading}</div>;
    }

    return (
        <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 print:py-0">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center no-print">
                    <h1 className="text-3xl font-bold text-gray-900">{t.result.title}</h1>
                    <p className="mt-2 text-gray-600">{t.result.subtitle}</p>
                </div>

                {/* PDF-style Report Container */}
                <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 p-8 print:shadow-none print:border-none">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        {/* Chart Section */}
                        <div className="w-full md:w-1/2">
                            <h2 className="text-xl font-semibold mb-4 text-center">{t.result.visualization}</h2>
                            <PolarAreaChart profile={profile} />
                        </div>

                        {/* Summary Section */}
                        <div className="w-full md:w-1/2">
                            <div className="bg-blue-50 p-6 rounded-xl">
                                <h3 className="text-lg font-bold text-blue-900 mb-2">{t.result.dominant}</h3>
                                <p className="text-3xl font-bold text-blue-600 mb-1">{profile.ranking[0].mode}</p>
                                <p className="text-sm text-blue-800">
                                    Your most developed function is {profile.ranking[0].mode}.
                                    This indicates a preference for {profile.ranking[0].mode.startsWith('E') ? 'Extraverted' : 'Introverted'} energy
                                    and {profile.ranking[0].mode.endsWith('J') || ['ET', 'EF', 'IT', 'IF'].includes(profile.ranking[0].mode) ? 'Judging' : 'Perceiving'} functions.
                                    {/* Note: Logic for P/J in SL-TDI is specific, I'm simplifying the text here */}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="my-8 border-t border-gray-100"></div>

                    {/* Detailed Table */}
                    <ScoreTable profile={profile} />
                </div>

                <div className="mt-8 text-center no-print">
                    <button
                        onClick={() => window.print()}
                        className="px-6 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors mr-4"
                    >
                        {t.result.print}
                    </button>
                    <Link href="/" className="text-blue-600 hover:underline">
                        {t.result.back}
                    </Link>
                </div>
            </div>
        </div>
    );
}
