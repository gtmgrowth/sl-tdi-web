'use client';

interface LikertScaleProps {
    value: number;
    onChange: (value: number) => void;
}

export default function LikertScale({ value, onChange }: LikertScaleProps) {
    return (
        <div className="flex gap-2 items-center justify-between max-w-md">
            <span className="text-xs text-gray-500">Never (1)</span>
            <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                    <button
                        key={num}
                        onClick={() => onChange(num)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${value === num
                                ? 'bg-blue-600 text-white shadow-lg scale-110'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {num}
                    </button>
                ))}
            </div>
            <span className="text-xs text-gray-500">Always (5)</span>
        </div>
    );
}
