import { FC } from "react";
interface IOurServicesProps { };

export const OurServices: FC<IOurServicesProps> = (props) => {
    return (
        <div className="flex flex-col gap-4 items-center">
            <h2 className="text-6xl sm:text-5xl font-sans font-semibold tracking-tight text-blue-600">Our Services</h2>
            <p className="text-xl text-black font-sans font-semibold">Enterprise Cybersecurity Solutions</p>
            <p className="text-base text-black w-[50%] text-center">From penetration testing to compliance, we provide end-to-end security services with transparent workflows and token-based pricing.</p>
        </div>
    );
}
