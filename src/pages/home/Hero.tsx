import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";
import { Highlighter } from "@/components/ui/highlighter";
import { MainButton } from "@/components/ui/custom-button";


function Hero() {
    return (
        <section className="hero-section relative w-full overflow-hidden">
            <DotPattern
                className={cn(
                "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]"
                )}
            />

            <div className="container">
                {/* Hero Badges */}
                <div className="hero-badges">
                    🎉 {" "}
                    <span className="gradient-text">No signup needed</span>
                </div>

                {/* Heading */}
                <h1 className="hero-title">
                    Get <div className="show-in-phone"></div> Interview-Ready 
                    <br /> 
                    Using Internprep’s{" "}
                    <AuroraText>
                        <a href="#features">Smart Features</a>
                    </AuroraText>
                </h1>
                
                {/* Description */}
                <p className="description hero-description">
                    Built specially for {" "} &nbsp; 
                    <Highlighter action="highlight" color="#a9f1f66d" iterations={3}>
                        frontend developers,
                    </Highlighter> {" "} &nbsp; 
                    InterviewPrep lets you practice real interview questions in a real interview-like environment — with AI-powered mock interviews and instant feedback.
                </p>

                {/* Main Button */}
                <MainButton />

                {/* Key Benefits */}
                <ul className="key-benefits">
                    <li><span className="check-icon">✔</span> No pressure</li>
                    <li><span className="check-icon">✔</span> Real-interview questions</li>
                    <li><span className="check-icon">✔</span> Honest feedback</li>
                </ul>
            </div>
        </section>
    )
};

export default Hero;