'use client';

import { ScoreProfile } from '@/lib/types';

interface ScoreTableProps {
    profile: ScoreProfile;
}

export default function ScoreTable({ profile }: ScoreTableProps) {
    return (
        <div className="mt-8">
            <h3 className="text-lg font-bold mb-4">Ranked Profile</h3>
            <div className="overflow-hidden rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mode</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Raw Score</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Percent</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {profile.ranking.map((mode, index) => {
                            let role = "Mid-Mode";
                            if (index === 0) role = "Dominant";
                            else if (index === 1) role = "Auxiliary";
                            else if (index === 7) role = "Least Developed";

                            return (
                                <tr key={mode.mode} className={index === 0 ? "bg-blue-50" : ""}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{index + 1}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{mode.mode}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mode.raw}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mode.percent}%</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${role === 'Dominant' ? 'bg-green-100 text-green-800' :
                                                role === 'Auxiliary' ? 'bg-blue-100 text-blue-800' :
                                                    role === 'Least Developed' ? 'bg-red-100 text-red-800' :
                                                        'bg-gray-100 text-gray-800'
                                            }`}>
                                            {role}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Energy Flow</h4>
                    <div className="flex justify-between text-sm">
                        <span>Introverting (I):</span>
                        <span className="font-bold">{profile.aggregates.I}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Extraverting (E):</span>
                        <span className="font-bold">{profile.aggregates.E}</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                        Diff: {profile.aggregates.diffIE}
                    </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Function Flow</h4>
                    <div className="flex justify-between text-sm">
                        <span>Perceiving (P):</span>
                        <span className="font-bold">{profile.aggregates.P}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Judging (J):</span>
                        <span className="font-bold">{profile.aggregates.J}</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                        Diff: {profile.aggregates.diffPJ}
                    </div>
                </div>
            </div>
        </div>
    );
}
