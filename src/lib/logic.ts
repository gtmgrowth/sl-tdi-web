import { Answer, Mode, ModeScore, AggregateScores, ScoreProfile } from './types';
import { questionModeMap } from './data';

const MODES: Mode[] = ['IS', 'ES', 'IN', 'EN', 'IT', 'ET', 'IF', 'EF'];

export function calculateProfile(answers: Answer[]): ScoreProfile {
    // 1. Calculate Raw Scores
    const rawScores: Record<Mode, number> = {
        IS: 0, ES: 0, IN: 0, EN: 0, IT: 0, ET: 0, IF: 0, EF: 0
    };

    answers.forEach(ans => {
        // Look up the mode from questionModeMap using numeric question ID
        const mode = questionModeMap[ans.questionId];
        if (mode && MODES.includes(mode)) {
            rawScores[mode] += ans.value;
        }
    });

    // 2. Calculate Grand Total
    const grandTotal = Object.values(rawScores).reduce((sum, val) => sum + val, 0);

    // 3. Calculate Percent Scores & Create ModeScore objects
    const modes: ModeScore[] = MODES.map(mode => {
        const raw = rawScores[mode];
        const percent = grandTotal > 0 ? (raw / grandTotal) * 100 : 0;
        return {
            mode,
            raw,
            percent: parseFloat(percent.toFixed(1)) // Round to 1 decimal place
        };
    });

    // 4. Calculate Aggregate Scales
    // Introverting (I) = IS + IN + IF + IT
    const I = rawScores.IS + rawScores.IN + rawScores.IF + rawScores.IT;
    // Extraverting (E) = ES + EN + EF + ET
    const E = rawScores.ES + rawScores.EN + rawScores.EF + rawScores.ET;

    // Perceiving (P) = IS + IN + ES + EN
    const P = rawScores.IS + rawScores.IN + rawScores.ES + rawScores.EN;
    // Judging (J) = IT + IF + ET + EF
    const J = rawScores.IT + rawScores.IF + rawScores.ET + rawScores.EF;

    const aggregates: AggregateScores = {
        I,
        E,
        P,
        J,
        diffIE: Math.abs(I - E),
        diffPJ: Math.abs(P - J)
    };

    // 5. Ranking
    // Sort by Raw Score descending
    const ranking = [...modes].sort((a, b) => b.raw - a.raw);

    return {
        modes,
        aggregates,
        ranking
    };
}
