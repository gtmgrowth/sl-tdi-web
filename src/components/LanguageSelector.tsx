'use client';
import { useLanguage } from '@/context/LanguageContext';

export default function LanguageSelector() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="absolute top-4 right-4 z-50">
            <div className="flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <button
                    onClick={() => setLanguage('ko')}
                    className={`px-3 py-1.5 text-sm font-medium transition-colors ${language === 'ko'
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                >
                    KR
                </button>
                <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1.5 text-sm font-medium transition-colors ${language === 'en'
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                >
                    EN
                </button>
            </div>
        </div>
    );
}
