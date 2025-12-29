import { Hero } from "@/src/components/layout/Hero";
import { OurServices } from "@/src/components/layout/OurServices";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[url('/backGroundImage.svg')] bg-no-repeat bg-center bg-cover">
            <Hero />
            <OurServices />
        </div>
    );
}
