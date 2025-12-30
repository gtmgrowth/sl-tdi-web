'use client';

import {
    Chart as ChartJS,
    RadialLinearScale,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { PolarArea } from 'react-chartjs-2';
import { ScoreProfile, Mode } from '@/lib/types';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

interface PolarAreaChartProps {
    profile: ScoreProfile;
}

export default function PolarAreaChart({ profile }: PolarAreaChartProps) {
    // Order: ES, EN, EF, ET, IF, IT, IN, IS
    // This corresponds to TR -> BR -> BL -> TL (Clockwise from Top)
    // Note: Chart.js starts at 12 o'clock by default.

    const orderedModes: Mode[] = ['ES', 'EN', 'EF', 'ET', 'IF', 'IT', 'IN', 'IS'];

    const dataValues = orderedModes.map(mode => {
        const modeScore = profile.modes.find(m => m.mode === mode);
        return modeScore ? modeScore.raw : 0;
    });

    // Colors
    // Extraverted (Warm): Red/Orange
    // Introverted (Cool): Blue/Teal
    const backgroundColors = [
        'rgba(255, 99, 132, 0.7)',  // ES - Red
        'rgba(255, 159, 64, 0.7)',  // EN - Orange
        'rgba(255, 205, 86, 0.7)',  // EF - Yellow
        'rgba(255, 99, 71, 0.7)',   // ET - Tomato
        'rgba(54, 162, 235, 0.7)',  // IF - Blue
        'rgba(75, 192, 192, 0.7)',  // IT - Teal
        'rgba(153, 102, 255, 0.7)', // IN - Purple
        'rgba(201, 203, 207, 0.7)', // IS - Grey/Blue
    ];

    const data = {
        labels: orderedModes,
        datasets: [
            {
                label: 'Raw Score',
                data: dataValues,
                backgroundColor: backgroundColors,
                borderWidth: 1,
            },
        ],
    };

    const options = {
        scales: {
            r: {
                ticks: {
                    display: false // Hide numbers on the chart for cleaner look
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                }
            }
        },
        plugins: {
            legend: {
                position: 'right' as const,
            }
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <PolarArea data={data} options={options} />
        </div>
    );
}
