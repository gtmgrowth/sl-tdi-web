import { Situation, Mode } from './types';
import questionsDataKo from './questions.json';
import questionsDataEn from './questions_en.json';

// Type definition for questions data
interface QuestionsData {
    testInfo: {
        title: string;
        totalSituations: number;
        questionsPerSituation: number;
        totalQuestions: number;
        scale: { min: number; max: number };
    };
    situations: Situation[];
}

const dataKo = questionsDataKo as QuestionsData;
const dataEn = questionsDataEn as QuestionsData;

// Function to get situations based on language
export const getSituations = (lang: 'ko' | 'en' = 'ko'): Situation[] => {
    return lang === 'en' ? dataEn.situations : dataKo.situations;
};

// Keep existing export for backward compatibility if needed, but it will be static Korean
export const situations: Situation[] = dataKo.situations;

// Create a map for quick lookup of question type by question ID (Language independent)
export const questionModeMap: Record<number, Mode> = {};

dataKo.situations.forEach(situation => {
    situation.questions.forEach(question => {
        questionModeMap[question.id] = question.type;
    });
});
