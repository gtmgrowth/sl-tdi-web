export type Mode = 'IS' | 'ES' | 'IN' | 'EN' | 'IT' | 'ET' | 'IF' | 'EF';

export interface Question {
    id: number;
    text: string;
    type: Mode;
}

export interface Situation {
    id: number;
    description: string;
    questions: Question[];
}

export interface Answer {
    situationId: number;
    questionId: number;
    value: number; // 1-5
}

export interface ModeScore {
    mode: Mode;
    raw: number;
    percent: number;
}

export interface AggregateScores {
    I: number;
    E: number;
    P: number;
    J: number;
    diffIE: number;
    diffPJ: number;
}

export interface ScoreProfile {
    modes: ModeScore[];
    aggregates: AggregateScores;
    ranking: ModeScore[];
}
