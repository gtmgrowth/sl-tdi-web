'use client';

import { Situation, Answer } from '@/lib/types';
import LikertScale from './LikertScale';

interface SituationCardProps {
    situation: Situation;
    answers: Answer[];
    onAnswer: (questionId: number, value: number) => void;
}

export default function SituationCard({ situation, answers, onAnswer }: SituationCardProps) {
    const getAnswerValue = (questionId: number) => {
        const answer = answers.find(a => a.questionId === questionId);
        return answer ? answer.value : 0;
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
                Situation {situation.id}: {situation.description}
            </h2>

            <div className="space-y-6">
                {situation.questions.map((q) => (
                    <div key={q.id} className="border-b border-gray-50 pb-4 last:border-0">
                        <p className="mb-3 text-gray-700 font-medium">{q.text}</p>
                        <LikertScale
                            value={getAnswerValue(q.id)}
                            onChange={(val) => onAnswer(q.id, val)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
