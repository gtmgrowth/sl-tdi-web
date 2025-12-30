export const translations = {
    ko: {
        common: {
            title: "SL-TDI 성격 유형 검사",
        },
        home: {
            title: "SL-TDI 성격 유형 검사",
            description: "Singer-Loomis Type Deployment Inventory. 20가지 상황을 통해 당신의 인지 스타일을 발견하세요.",
            start: "검사 시작",
        },
        test: {
            title: "SL-TDI 검사",
            situation: "상황",
            of: "/",
            prev: "이전 상황",
            next: "다음 상황",
            finish: "검사 종료 & 결과 보기",
            warning: "모든 문항에 답변해주세요.",
        },
        result: {
            title: "검사 결과",
            subtitle: "당신의 Singer-Loomis 성격 유형 프로파일",
            visualization: "프로파일 시각화",
            dominant: "주요 유형 (Dominant Mode)",
            score: "점수",
            rank: "순위",
            print: "인쇄 / PDF 저장",
            back: "홈으로 돌아가기",
            loading: "결과 불러오는 중...",
            download: "결과 다운로드",
            restart: "다시 시작하기"
        }
    },
    en: {
        common: {
            title: "SL-TDI Personality Assessment",
        },
        home: {
            title: "SL-TDI Assessment",
            description: "Singer-Loomis Type Deployment Inventory. Discover your cognitive style through 20 situations.",
            start: "Start Assessment",
        },
        test: {
            title: "SL-TDI Assessment",
            situation: "Situation",
            of: "of",
            prev: "Previous Situation",
            next: "Next Situation",
            finish: "Finish & View Results",
            warning: "Please answer all questions.",
        },
        result: {
            title: "Assessment Results",
            subtitle: "Your Singer-Loomis Type Deployment Profile",
            visualization: "Profile Visualization",
            dominant: "Dominant Mode",
            score: "Score",
            rank: "Rank",
            print: "Print / Save as PDF",
            back: "Back to Home",
            loading: "Loading results...",
            download: "Download Results",
            restart: "Start Again"
        }
    }
};

export type Language = 'ko' | 'en';
export type Translation = typeof translations.en;
