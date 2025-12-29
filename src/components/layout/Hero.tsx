import { FC } from "react";
import { FeatureItem } from "../ui/FeatureItem";
import { Button } from "@/src/components/ui/Button";
import { StatsBar } from "../ui/Statsbar";
interface IHeroProps { };

export const Hero: FC<IHeroProps> = (props) => {
    return (
        <section className="py-24 sm:py-32 flex flex-col gap-10 items-center">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center">

                    {/* OUTLINED TEXT */}
                    <h1 className="text-6xl sm:text-8xl font-extrabold tracking-tight text-stroke-blue">
                        Protect Your Business
                    </h1>

                    {/* FILLED TEXT */}
                    <h2 className="mt-4 text-6xl sm:text-8xl font-extrabold tracking-tight text-stroke-blue">
                        with <span className="text-6xl sm:text-8xl font-extrabold tracking-tight text-blue-600">World-Class</span>
                    </h2>

                    <h3 className="mt-2 text-6xl sm:text-8xl font-extrabold tracking-tight text-blue-600">
                        Cybersecurity
                    </h3>

                </div>
            </div>
            <div className="flex justify-center gap-4">
                <Button variant="filled">
                    Get Started
                </Button>
                <Button variant="outlined">
                    Request Demo
                </Button>
            </div>
            <div className="flex flex-row gap-3 w-full justify-center">
                <FeatureItem text="Enterprise-grade security" />
                <FeatureItem text="ISO 27001 certified" />
                <FeatureItem text="24/7 monitoring" />
            </div>
            <p className="text-lg sm:text-sm font-normal tracking-tight text-black w-[55%] text-center">
                Comprehensive penetration testing, vulnerability assessment, and compliance solutions for enterprises. Trusted by leading banks, fintech companies, and healthcare providers.
            </p>
            <StatsBar
                stats={[
                    { value: "500+", label: "Clients Secured" },
                    { value: "99.9%", label: "Uptime SLA" },
                    { value: "24/7", label: "SOC Support" },
                    { value: "99.9%", label: "Uptime SLA" },
                ]}
            />
        </section>
    );
}
