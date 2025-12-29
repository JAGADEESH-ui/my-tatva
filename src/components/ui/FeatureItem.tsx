import Image from "next/image";
import { FC } from "react";

interface FeatureItemProps {
    text: string;
}

export const FeatureItem: FC<FeatureItemProps> = ({ text }) => {
    return (
        <div className="flex items-start gap-2">
            <div className="relative h-5 w-5 shrink-0">
                <Image
                    src="/check.svg"
                    alt="Check Icon"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            <p className="text-lg sm:text-sm font-semibold tracking-tight text-black">
                {text}
            </p>
        </div>
    );
};
