import { FC } from "react";

interface StatItem {
    value: string;
    label: string;
}

interface StatsBarProps {
    stats: StatItem[];
}

export const StatsBar: FC<StatsBarProps> = ({ stats }) => {
    return (
        <div className="mx-auto rounded-2xl bg-[#CCE71CE5] px-6 py-4">
            <div className="grid grid-cols-2 gap-y-16 sm:grid-cols-4 sm:gap-0">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className={`flex flex-col px-5 w-50 text-left ${index !== 0 ? "sm:border-l sm:border-black/20" : ""
                            }`}
                    >
                        <span className="text-2xl font-bold text-black">
                            {stat.value}
                        </span>
                        <span className="text-sm font-medium text-black">
                            {stat.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
