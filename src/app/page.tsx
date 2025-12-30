'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
    const { t } = useLanguage();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="text-center max-w-2xl">
                <h1 className="text-5xl font-bold text-gray-900 mb-6">
                    {t.home.title}
                </h1>
                <p className="text-xl text-gray-600 mb-12">
                    {t.home.description}
                </p>

                <Link
                    href="/test"
                    className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                >
                    {t.home.start}
                    <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>
        </main>
    );
}
